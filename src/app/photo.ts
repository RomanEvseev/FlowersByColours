import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Photo {

  private apiUrl = 'https://api.flickr.com/services/rest/?' +
    'method=flickr.photos.search&text=flowers&api_key=a5e95177da353f58113fd60296e1d250' +
    '&format=json&nojsoncallback=1&page=1&per_page=20';

  private redPhotosUrl = 'https://api.flickr.com/services/rest/?' +
    'method=flickr.photos.search&text=flowers&api_key=a5e95177da353f58113fd60296e1d250' +
    '&format=json&nojsoncallback=1&page=1&per_page=20&color=0';

  private greenPhotosUrl = 'https://api.flickr.com/services/rest/?' +
    'method=flickr.photos.search&text=flowers&api_key=a5e95177da353f58113fd60296e1d250' +
    '&format=json&nojsoncallback=1&page=1&per_page=20&color=5';

  private bluePhotosUrl = 'https://api.flickr.com/services/rest/?' +
    'method=flickr.photos.search&text=flowers&api_key=a5e95177da353f58113fd60296e1d250' +
    '&format=json&nojsoncallback=1&page=1&per_page=20&color=8';

  constructor(private http: HttpClient) { }

  getAllPhotos(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  getRedPhotos(): Observable<any> {
    return this.http.get(this.redPhotosUrl);
  }
  getGreenPhotos(): Observable<any> {
    return this.http.get(this.greenPhotosUrl);
  }
  getBluePhotos(): Observable<any> {
    return this.http.get(this.bluePhotosUrl);
  }
}
