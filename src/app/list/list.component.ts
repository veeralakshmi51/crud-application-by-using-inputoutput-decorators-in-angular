import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent {
@Input('fruitsInput')  fruits:string[]=[];
 @Output() delete=new EventEmitter<number>();
 @Output() edit=new EventEmitter<number>();
 onDelete(index:number){
  this.delete.emit(index);
 }
 onEdit(index:number){
  this.edit.emit(index);
 }
}
