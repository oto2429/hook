import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ToDoItem } from '../model/to-do-item.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GetToDoList {
  public http = inject(HttpClient)
  
  public getToDoList():Observable<ToDoItem>{
    return this.http.get<ToDoItem>(
      `https://restaurant.stepprojects.ge/api/Products/GetAll`
    )

  }

}
