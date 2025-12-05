import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetToDoList } from '../../services/get-to-do-list';

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.scss',
})
export class ToDoList implements OnInit {
  public getToDoListServ = inject(GetToDoList);

  products: any[] = [];   
  loading = true;

  ngOnInit(): void {
    this.getToDoListServ.getToDoList().subscribe((data: any) => {
      console.log(data);       
      this.products = data;   
      this.loading = false;
    });
  }
}
