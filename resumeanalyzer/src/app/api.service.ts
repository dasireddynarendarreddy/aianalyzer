import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Resume { id: number; name: string; }
export interface Summary { id: number; topic: string; averageScore: number; }
export interface Question { id: number; question: string; }
export interface Started { id: number; questions: Question[]; }
export interface Feedback { score: number; missedPoints: string[]; betterAnswer: string; }
export interface ReportData {
  averageScore: number; weakTopics: string[];
  items: { question: string; score: number; betterAnswer: string }[];
}
export interface Option { value: string; option: string; }
export interface QuizQuestion { question: string; options: Option[]; correctoption: string; }

export interface ResumeScore { Score:string,weakpoints:string,strongpoints:string }
 
export interface DsaRoadmap { platform: string; patternstopractice: string;time:string }
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  current?: Started; // questions of the running interview

  baseurl = "https://airesumeanalyzer-production-b8dab1ac.up.railway.app/api/";

  resumes() { return this.http.get<Resume[]>('/api/resumes'); }
  interviews() { return this.http.get<Summary[]>('/api/interviews'); }
  upload(file: File) {
    const data = new FormData();
    data.append('file', file);
    return this.http.post<QuizQuestion[]>(`${this.baseurl}resume/uploadquiz`, data);
  }
  start(resumeId: number, topic: string) {
    return this.http.post<Started>(`${this.baseurl}/api/interviews`, { resumeId, topic });
  }
  answer(id: string, questionId: number, answer: string) {
    return this.http.post<Feedback>(`${this.baseurl}/api/interviews/${id}/answers`, { questionId, answer });
  }
  report(id: string) { return this.http.get<ReportData>(`${this.baseurl}/api/interviews/${id}/report`); }


  
  
  resumescore(file: File) {

    const data = new FormData();
    data.append('file', file);
     return this.http.post< ResumeScore>(`${this.baseurl}resume/uploadscore`,data); }


dsaRoadMap(file: File) {
  const data = new FormData();
  data.append('file', file); 
   return this.http.post<DsaRoadmap[]>(`${this.baseurl}resume/uploaddsa`,data); 
  }
}

