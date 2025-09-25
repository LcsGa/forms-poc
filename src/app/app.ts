import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styles: `
    [popover]:has(:nth-child(n + 2)) {
      display: block;
    }
  `,
  template: `
    <h1>My incredible app</h1>

    <router-outlet />

    <div popover>
      <router-outlet name="dialog" />
    </div>
  `,
})
export class App {}
