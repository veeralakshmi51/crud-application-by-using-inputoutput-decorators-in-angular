import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
  constructor(private toast:ToastrService){}
  fruitForm=new FormGroup({
    fruitname:new FormControl('',Validators.required)
  })
  fruits:string[]=[];
  editIndex:number|null=null;
  addCar() {
    if (this.fruitForm.invalid) return;

    const value = this.fruitForm.value.fruitname!;
    if (this.editIndex !== null) {
      this.fruits[this.editIndex] = value;
      this.toast.success('Fruit edited successfully');
      this.editIndex = null;
    } else {
      this.fruits.push(value);
      this.toast.success('Fruit added successfully');
    }

    this.fruitForm.reset();
  }

onDelete(index:number){
  this.fruits.splice(index,1);
  this.toast.error('Data deleted successfully');
}
onEdit(index:number){
  this.editIndex=index;
  this.fruitForm.setValue({fruitname:this.fruits[index]});
}
}
 