import { Component, signal } from '@angular/core';
import { Photo } from './photo';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('FlowersByColours');
  allPhotosURLs: string[] = [];
  redPhotosURLs: string[] = [];
  greenPhotosURLs: string[] = [];
  bluePhotosURLs: string[] = [];
  constructor(private photoService: Photo) { }


  getAllPhotos(): void {
    this.photoService.getAllPhotos().subscribe(photos => {
      let numPhot = photos.photos.photo;
      for (const item of numPhot) {
        const photoURL = 'https://farm' +
          item.farm + '.staticflickr.com/' + item.server + '/' + item.id + '_' +
          item.secret + '.jpg';
        console.log(photoURL);
        this.allPhotosURLs.push(photoURL);
      }

    })
  }
  getRedPhotos(): void {
    this.photoService.getRedPhotos().subscribe(photos => {
      let numPhot = photos.photos.photo;
      for (const item of numPhot) {
        const photoURL = 'https://farm' +
          item.farm + '.staticflickr.com/' + item.server + '/' + item.id + '_' +
          item.secret + '.jpg';
        console.log(photoURL);
        this.redPhotosURLs.push(photoURL);
      }
    });
  }

  getGreenPhotos(): void {
    this.photoService.getGreenPhotos().subscribe(photos => {
      let numPhot = photos.photos.photo;
      for (const item of numPhot) {
        const photoURL = 'https://farm' +
          item.farm + '.staticflickr.com/' + item.server + '/' + item.id + '_' +
          item.secret + '.jpg';
        console.log(photoURL);
        this.greenPhotosURLs.push(photoURL);
      }
    });
  }

  getBluePhotos(): void {
    this.photoService.getBluePhotos().subscribe(photos => {
      let numPhot = photos.photos.photo;
      for (const item of numPhot) {
        const photoURL = 'https://farm' +
          item.farm + '.staticflickr.com/' + item.server + '/' + item.id + '_' +
          item.secret + '.jpg';
        console.log(photoURL);
        this.bluePhotosURLs.push(photoURL);//
      }
    });
  }
}
