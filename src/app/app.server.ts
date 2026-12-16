import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { HttpClientModule } from '@angular/common/http';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { AppModule } from './app.module';
import { AppComponent } from './app.component';
import { POST_MARKDOWN_LOADER } from './posts/post-markdown';

@NgModule({
  imports: [
    // The AppServerModule should import your AppModule followed
    // by the ServerModule from @angular/platform-server.
    AppModule,
    ServerModule,
  ],
  providers: [
    {
      provide: POST_MARKDOWN_LOADER,
      useValue: (slug: string) => {
        const path = join(process.cwd(), 'src', 'assets', 'posts', `${slug}.md`);
        return existsSync(path) ? readFileSync(path, 'utf8') : null;
      },
    },
  ],
  // Since the bootstrapped component is not inherited from your
  // imported AppModule, it needs to be repeated here.
  bootstrap: [ AppComponent ],
})
export class AppServerModule {}
