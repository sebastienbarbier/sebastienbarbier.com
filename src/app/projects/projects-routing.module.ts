import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProjectsPageComponent } from './projects.component';
import { Seven23Component } from './seven23/seven23.component';
import { ShelluiComponent } from './shellui/shellui.component';

const DESCRIPTION = {
  'projects': `Open-source projects by Sébastien Barbier: Shellui, a platform for web apps, and Seven23, an end-to-end encrypted budget app.`,
  'shellui': `Shellui is an open-source platform that brings independently built web apps together under shared navigation, sign-in, administration, and storage.`,
  'seven23': `Seven23 is an open-source, privacy-first personal expense tracker with secure end-to-end encryption built in by design.`,
};

const routes: Routes = [
  {
    path: '',
    component: ProjectsPageComponent,
    data: {
      title: 'Projects',
      description: DESCRIPTION.projects,
      state: 'projects',
      shareImage: '/assets/images/shellui/shellui_layout.png',
    },
  },
  {
    path: 'shellui',
    component: ShelluiComponent,
    data: {
      title: 'Shellui',
      description: DESCRIPTION.shellui,
      state: 'shellui',
      shareImage: '/assets/images/shellui/shellui_layout.png',
    },
  },
  {
    path: 'seven23',
    component: Seven23Component,
    data: {
      title: 'Seven23',
      description: DESCRIPTION.seven23,
      state: 'seven23',
      shareImage: '/assets/images/seven23/seven23_layout.png',
    },
  },
  // Past projects, removed in version 3. Also listed in scripts/generate-site-files.js.
  { path: 'fromedwin', redirectTo: '/projects' },
  { path: 'mozilla', redirectTo: '/projects' },
  { path: 'chefclub', redirectTo: '/projects' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
