import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-pass-cheked-in',
  templateUrl: './pass-cheked-in.component.html',
  styleUrls: ['./pass-cheked-in.component.scss']
})
export class PassChekedInComponent implements OnInit {

  @Input() checkedpas! : number
  @Input() totalpass! : number
  constructor() { }

  ngOnInit(): void {
  }

}
