import { Component, Inject, OnInit, HostBinding, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';

import {
  trigger,
  transition,
} from '@angular/animations';

import resume_json from './resume.data';

const resumeTransition = trigger('resumeTransition', [
  transition(':enter', [
  ]),
  transition(':leave', [
  ])
]);

function getAge (birthDate: Date) {
  var today = new Date();
  var age = today.getFullYear() - birthDate.getFullYear();
  var m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
  }
  return age;
}

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss'],
  animations: [ resumeTransition ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ResumeComponent implements OnInit {

  experiences: any;
  softSkills: any;
  conferences: any;
  educations: any;
  age: number;

  constructor(
    @Inject(PLATFORM_ID) private platformId: any
  ) {
    this.age = getAge(new Date(1988, 0, 31));

    // Data are stored within a typescipt object
    // (not json to have Date object instead of string)
    this.experiences = resume_json.experiences;
    this.softSkills = resume_json.softSkills;
    this.educations = resume_json.educations;
    this.conferences = resume_json.conferences;
  }

  ngOnInit(): void {
  }

  @HostBinding('@resumeTransition') '': string;
}
