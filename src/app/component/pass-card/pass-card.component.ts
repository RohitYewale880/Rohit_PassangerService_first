import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipassenger } from 'src/app/models/pass';
import { PassangerService } from 'src/app/services/passanger.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {

  @Input()passobj! : Ipassenger
  isineditmode : boolean = false
  @ViewChild('fullname') fullname! : ElementRef
  constructor(
    private passservice : PassangerService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate(){
    this.passobj.fullname = this.fullname.nativeElement.value
    this.passservice.Updatepass(this.passobj).subscribe(res=>{
      this.snakbar.Opensnak(res.msg)

      this.isineditmode = false
    })
  }

  onRemove(id : string){
    this.passservice.Removepass(id).subscribe(res => {
      this.snakbar.Opensnak(res.msg)
    })
  }

}
