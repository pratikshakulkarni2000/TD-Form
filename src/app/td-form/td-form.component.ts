import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TdFormComponent implements OnInit {

  @ViewChild('signUpForm') signUpForm !: NgForm


  userDetails = {
    userName : 'Aishwarya',
    email : 'aishwarya@gmail.com',
    secretQuestion : 'FavBook',
    answer : 'Wings Of Fire',
    isSubscribed : true,
    mocontact : 'phone'
  }

  onPatch() {
    this.signUpForm.form.patchValue(this.userDetails);
  }


  onSubmit(){
    console.log(this.signUpForm)
    console.log(this.signUpForm.form.value)
    this.signUpForm.reset()
  }

  constructor() { }

  ngOnInit(): void {
  }

}
