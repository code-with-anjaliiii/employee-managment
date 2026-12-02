import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// BehaviorSubject – Ek component se doosre component tak data bhejne mein help karta hai.

@Injectable({
  providedIn: 'root'
})
export class Shared {

//data send krne ke liye
  private filterSubject = new BehaviorSubject<string>('');

  //data receive ke liye
  filterValue = this.filterSubject.asObservable();

  sendFilter(value: string) {
    this.filterSubject.next(value);
  }

  //sort method
  sortList(list: any[]) {
   return list.sort((a, b) =>
    a.firstName.localeCompare(b.firstName)
  );
}
}
