import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, DsaRoadmap } from  '../../api.service';
import {QuizQuestion} from '../../api.service';
import { CommonModule } from '@angular/common';
import { ResumeScore } from '../../api.service';
@Component({
  selector: 'app-upload',
  imports: [CommonModule],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})




export class Upload {
  private api = inject(ApiService);
  private router = inject(Router);
  busy = signal(false);
  error = signal('');
  resumescore=signal<ResumeScore>({} as ResumeScore);
  questions = signal<QuizQuestion[]>([]);
  file = signal<File>(new File([], ''));
  tab = signal('upload');
  dsaroadmap=signal<DsaRoadmap[]>([] as DsaRoadmap[]);

  pick(file?: File) {
    if (!file) { this.error.set('Choose a PDF first.'); return; }
    this.file.set(file);
    this.busy.set(true);
    this.fileName.set(file.name);
    //this.error.set('');
    /*this.response=this.api.upload(file).subscribe({
     next: (result) => {
    this.questions.set(result);
    this.busy.set(false);
    console.log(result);          // log it here
  },
      error: () => {
        this.busy.set(false);
        this.error.set('Upload failed. Check that the backend is running.');
      },
    });
    console.log(this.response.value);*/
  }

  selected = signal<Record<number, string>>({});
submitted = signal(false);

choose(q: number, option: string) {
  console.log(`Question ${q} selected option: ${option}`);
  this.selected.update(s => ({ ...s, [q]: option }));
}

score() {
  if(this.answered()==0)  alert("Please answer atleast one question");
  console.log(this.questions().filter((q, i) => this.selected()[i] === q.correctoption).length);
  return this.questions().filter((q, i) => this.selected()[i] === q.correctoption).length;
}
fileName = signal('');

answered() {
  return Object.keys(this.selected()).length;
}

   submitqns()
   {
      if(this.answered()!=this.questions().length)  alert("Please answer all the question");
      else
      {
        this.submitted.set(true);
      }
   }

   open(value: string)
   {

    if(this.file().size==0)  { alert("Please upload a file first"); return; }
    else if(this.tab()==value)  return;
    else
    {
      this.tab.set(value);
       if(value=='score')
       {
          this.api.resumescore(this.file()).subscribe({
            next: (result) => {
              this.resumescore.set(result);
            }
          });
       }
       else if(value=='quiz')
       {
          this.api.upload(this.file()).subscribe({
            next: (result) => {
              this.questions.set(result);
            }
          });
       }
       else{
        this.api.dsaRoadMap(this.file()).subscribe({
          next: (result) => {
            this.dsaroadmap.set(result);
          }
        });
       }
      }
   }
}