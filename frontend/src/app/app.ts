import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ScienceHub');
  protected readonly apiMessage = signal<string | null>(null);
  protected readonly apiError = signal<string | null>(null);
  protected readonly loading = signal(false);

  constructor(private http: HttpClient) {}

  testApi() {
    this.loading.set(true);
    this.apiError.set(null);
    this.apiMessage.set(null);

    this.http.get<{ message: string }>('/api/hello').subscribe({
      next: (response) => {
        this.apiMessage.set(response.message);
        this.loading.set(false);
      },
      error: (err) => {
        this.apiError.set('Failed to connect to API: ' + err.message);
        this.loading.set(false);
      }
    });
  }
}
