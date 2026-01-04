import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
  todoArr: Array<Itodo> = [
    {
      todoItem: "JS",
      todoId: "123"
    },
    {
      todoItem: "TS",
      todoId: "124"
    },
    {
      todoItem: "ANGULAR",
      todoId: "123"
    }
  ];

  isInEditMode: boolean = false;
  editId !: string;
  @ViewChild("todoItem") todoItem !: ElementRef;
  constructor(
    private _snackBar: MatSnackBar,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void { }


  trackById(index: number, todo: Itodo) {
    return todo.todoId
  }

  onTodoAdd() {
    if (this.todoItem.nativeElement.value.length > 0) {
      let todoObj: Itodo = {
        todoItem: this.todoItem.nativeElement.value,
        todoId: Date.now().toString()
      }

      this.todoItem.nativeElement.value = "";
      this.todoArr.push(todoObj)
      this._snackBar.open("The Todo Item Created Successfully!!", 'Close', {
        verticalPosition : "top",
        horizontalPosition : "left",
        duration : 3000
      })
    }
  }

  onEdit(todo: Itodo) {
 this.editId = todo.todoId;
 this.todoItem.nativeElement.value = todo.todoItem
 this.isInEditMode = true
  }

  onTodoUpdate() {
    let updateObj : Itodo = {
      todoItem : this.todoItem.nativeElement.value,
      todoId : this.editId
    } 
    this.todoItem.nativeElement.value = "";
    let getIndex = this.todoArr.findIndex(t => t.todoId === updateObj.todoId)
    this.todoArr[getIndex] = updateObj
    this.isInEditMode = false

    this._snackBar.open("The Todi Item Is Updated Successfully!!", "Close", {
      horizontalPosition : "left",
      verticalPosition : "top",
      duration : 3000
    })
  }

  onRemove(id : string) {


let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.width = "500px"
    let MatDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
    MatDialogRef.afterClosed()
      .subscribe(res => {
        if (res) {
          let getIndex = this.todoArr.findIndex(t => t.todoId === id)
    this.todoArr.splice(getIndex, 1)
    this._snackBar.open("The Todo Item Removed Successfully !!", "Close", {
      verticalPosition : "top",
      horizontalPosition: "left",
      duration: 3000
    })
        }
      })











    
  }

}
