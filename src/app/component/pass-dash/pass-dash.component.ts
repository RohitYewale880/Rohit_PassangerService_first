import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/models/pass';
import { PassangerService } from 'src/app/services/passanger.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-pass-dash',
  templateUrl: './pass-dash.component.html',
  styleUrls: ['./pass-dash.component.scss']
})
export class PassDashComponent implements OnInit {

  passdata! : Array<Ipassenger>
  chekceindata! : Array<Ipassenger>
  constructor(
    private passservice : PassangerService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.passservice.getpassanger().subscribe(res => {
      this.passdata = res
    })

    this.passservice.getcheckedpassarr().subscribe(res => {
      this.chekceindata = res
    })
  }

  trafun(ind : number, pass : Ipassenger){
    return pass.id
  }

}
