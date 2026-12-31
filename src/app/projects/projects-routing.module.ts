import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProjectsPageComponent } from './projects.component';
import { Seven23Component } from './seven23/seven23.component';
import { ShelluiComponent } from './shellui/shellui.component';
import { albumRoute } from '../photos/album';
import screens from './screens.json';

const screensRoute = (project: keyof typeof screens, name: string) => albumRoute({
  address: `/projects/${project}`,
  back: `Back to ${name}`,
  photos: screens[project],
  title: ({ title, place }) => `${title}, ${place}`,
  description: ({ alt }) => `${alt}. Screenshot from the ${name} project of Sébastien Barbier.`,
}, project, 'screen');

const DESCRIPTION = {
  'projects': `Projects Sébastien Barbier is currently building and maintaining: Shellui, an open-source web app platform, and Seven23, an encrypted budget app.`,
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
      title: 'Shellui, open-source web app platform',
      description: DESCRIPTION.shellui,
      state: 'shellui',
      shareImage: '/assets/images/shellui/shellui_layout.png',
    },
  },
  {
    path: 'seven23',
    component: Seven23Component,
    data: {
      title: 'Seven23, encrypted budget app',
      description: DESCRIPTION.seven23,
      state: 'seven23',
      shareImage: '/assets/images/seven23/seven23_layout.png',
    },
  },
  screensRoute('shellui', 'Shellui'),
  screensRoute('seven23', 'Seven23'),
  // Old projects, removed. Also listed in scripts/generate-site-files.js.
  { path: 'fromedwin', redirectTo: '/projects' },
  { path: 'mozilla', redirectTo: '/projects' },
  { path: 'chefclub', redirectTo: '/projects' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
