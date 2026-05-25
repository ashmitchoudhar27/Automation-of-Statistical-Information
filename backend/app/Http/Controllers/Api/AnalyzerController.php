<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AnalyzerController extends Controller
{
    public function uploadAndAnalyze(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimetypes:text/csv,text/plain|max:10240', // 10MB max
        ]);

        $file = $request->file('file');
        
        // Read the CSV
        $handle = fopen($file->getRealPath(), "r");
        $headers = fgetcsv($handle);
        
        if (!$headers || count($headers) < 2) {
            return response()->json(['error' => 'Invalid CSV format. Needs at least Name and one Subject.'], 400);
        }

        // Clean headers (remove BOM if exists, trim whitespace)
        $headers = array_map(function($header) {
            // Remove UTF-8 BOM
            $header = preg_replace('/\x{EF}\x{BB}\x{BF}/', '', $header);
            return trim($header);
        }, $headers);

        $nameHeaderIndex = 0; // Assume first column is name
        $subjectHeaders = array_slice($headers, 1);
        
        $students = [];
        $subjectTotals = array_fill_keys($subjectHeaders, 0);
        $subjectCounts = array_fill_keys($subjectHeaders, 0);
        
        $classTotalScore = 0;
        $totalGradesRecorded = 0;

        while (($row = fgetcsv($handle)) !== false) {
            // Skip empty rows
            if (!array_filter($row)) continue;

            $name = $row[$nameHeaderIndex];
            $studentTotal = 0;
            $studentSubjectsCount = 0;
            
            $subjectScores = [];

            foreach ($subjectHeaders as $index => $subject) {
                // $index + 1 because $subjectHeaders is sliced from $headers
                $score = isset($row[$index + 1]) ? floatval($row[$index + 1]) : 0;
                
                $subjectScores[$subject] = $score;
                $studentTotal += $score;
                $studentSubjectsCount++;
                
                $subjectTotals[$subject] += $score;
                $subjectCounts[$subject]++;
                
                $classTotalScore += $score;
                $totalGradesRecorded++;
            }

            $students[] = [
                'name' => $name,
                'scores' => $subjectScores,
                'total' => $studentTotal,
                'average' => $studentSubjectsCount > 0 ? round($studentTotal / $studentSubjectsCount, 2) : 0
            ];
        }
        fclose($handle);

        if (count($students) === 0) {
            return response()->json(['error' => 'CSV file contains no data.'], 400);
        }

        // 1. Calculate Toppers (Sort by total score descending)
        usort($students, function ($a, $b) {
            return $b['total'] <=> $a['total'];
        });
        
        $toppers = array_slice($students, 0, 3); // Top 3

        // 2. Class Average
        $classAverage = $totalGradesRecorded > 0 ? round($classTotalScore / count($students), 2) : 0;

        // 3. Subject Performance
        $subjectPerformance = [];
        foreach ($subjectHeaders as $subject) {
            $avg = $subjectCounts[$subject] > 0 ? round($subjectTotals[$subject] / $subjectCounts[$subject], 2) : 0;
            $subjectPerformance[] = [
                'subject' => $subject,
                'average' => $avg
            ];
        }

        // Generate response
        return response()->json([
            'message' => 'Data processed successfully',
            'statistics' => [
                'classAverage' => $classAverage,
                'totalStudents' => count($students),
                'toppers' => $toppers,
                'subjectPerformance' => $subjectPerformance,
            ]
        ]);
    }
}
