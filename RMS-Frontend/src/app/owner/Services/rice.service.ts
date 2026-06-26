import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserStorageService } from 'src/app/basic/service/storage/user-storage.service';

const BASIC_URL = 'http://localhost:8080/';

@Injectable({
  providedIn: 'root'
})
export class RiceService {

  constructor(private http: HttpClient) { }

  addRice(data: any): Observable<any> {

  const token = UserStorageService.getToken();

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

    return this.http.post(
      BASIC_URL + 'owner/add-rice',
      data,
      { headers }
    );

  }

}