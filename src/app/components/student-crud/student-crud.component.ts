import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../models/student';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-crud',
  templateUrl: './student-crud.component.html',
  styleUrls: ['./student-crud.component.scss']
})
export class StudentCrudComponent implements OnInit {
  isInEditMode: boolean = false;
  editId !: string;

  @ViewChild("fname") fname !: ElementRef;
  @ViewChild("lname") lname !: ElementRef
  @ViewChild("email") email !: ElementRef
  @ViewChild("contact") contact !: ElementRef

  stdArr: Array<Istd> = [
    {
      fname: "john",
      lname: "doe",
      email: "jd@gmail.com",
      contact: 162647484858,
      stdId: "123"
    },
    {
      fname: "May",
      lname: "doe",
      email: "md@gmail.com",
      contact: 122647484858,
      stdId: "124"
    },
    {
      fname: "Jund",
      lname: "doe",
      email: "Juned@gmail.com",
      contact: 122678484858,
      stdId: "128"
    }

  ]


  constructor(
    private _snackBar: MatSnackBar,
    private _matDialog: MatDialog
  ) { }

  trackById(index: number, std: Istd) {
    return std.stdId
  }


  ngOnInit(): void { }

  onStdAdd() {
    let stdObj: Istd = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      stdId: Date.now().toString()

    }
    this.fname.nativeElement.value = ""
    this.lname.nativeElement.value = ""
    this.email.nativeElement.value = ""
    this.contact.nativeElement.value = ""

    this.stdArr.push(stdObj)

    this._snackBar.open("The Sudent Created Successfully !!", "Close", {
      horizontalPosition: "left",
      verticalPosition: "top",
      duration: 3000
    })
  }

  onStdUpdate() {
    let updatedObj: Istd = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.contact.nativeElement.value,
      stdId: this.editId
    }
    this.fname.nativeElement.value = ""
    this.lname.nativeElement.value = ""
    this.email.nativeElement.value = ""
    this.contact.nativeElement.value = ""

    let getIndex = this.stdArr.findIndex(s => s.stdId === this.editId)
    this.stdArr[getIndex] = updatedObj
    this.isInEditMode = false
    this._snackBar.open("The Sudent Updated Successfully !!", "Close", {
      horizontalPosition: "left",
      verticalPosition: "top",
      duration: 3000
    })

  }


  onEdit(std: Istd) {
    this.fname.nativeElement.value = std.fname;
    this.lname.nativeElement.value = std.lname
    this.email.nativeElement.value = std.email;
    this.contact.nativeElement.value = std.contact

    this.isInEditMode = true;
    this.editId = std.stdId;
  }


  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.width = "500px"
    let MatDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
    MatDialogRef.afterClosed()
      .subscribe(res => {
        if (res) {
          let getIndex = this.stdArr.findIndex(s => s.stdId === id)
          let std = this.stdArr.splice(getIndex, 1)
          this._snackBar.open("The Sudent Deleted Successfully !!", "Close", {
            horizontalPosition: "left",
            verticalPosition: "top",
            duration: 3000
          })
        }
      })

  }
}
