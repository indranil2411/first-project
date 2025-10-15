import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BACKEND_URL } from '../../environments/env';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title: string = 'Loading...';

  constructor(public http: HttpClient) {}
  

  fetchData(): Observable<any> {
    console.log("Backend URL: ", BACKEND_URL);
    
    return this.http.get(BACKEND_URL);
  }

  ngOnInit(): void {
    this.fetchData().subscribe({
      next: (res: any) => {
        this.title = res.message;        
      },
      error: (err) => {
        console.error('Failed to fetch data:', err);
        this.title = 'Failed to load title.';
      }
    });
  }
}
