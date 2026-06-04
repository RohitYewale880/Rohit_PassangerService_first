import { Injectable } from '@angular/core';
import { Ipassenger, Ires } from '../models/pass';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassangerService {


  passengerArr: Array<Ipassenger> = [
    {
      id: "1",
      fullname: 'Stephen',
      ckeckedIn: true,
      checkInDate: 11234567899,
      children: null
    },
    {
      id: "2",
      fullname: 'Rose',
      ckeckedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chioe', age: 7 }
      ]
    },
    {
      id: "3",
      fullname: 'john',
      ckeckedIn: false,
      checkInDate: 18765421,
      children: null
    },
    {
      id: "2",
      fullname: 'may',
      ckeckedIn: true,
      checkInDate: null,
      children: [
        { name: 'hdd', age: 14 },
        { name: 'fsd', age: 6 }
      ]
    }
  ]
  constructor() { }

  getpassanger() : Observable<Ipassenger[]>{
    return of(this.passengerArr)
  }

  getcheckedpassarr() :Observable<Ipassenger[]>{
    let arr = this.passengerArr.filter(ele => ele.ckeckedIn)
    return of(arr)
  }

  Removepass(id :string) : Observable<Ires<Ipassenger>>{
    let getindex = this.passengerArr.findIndex(ele => ele.id === id)
    let pass = this.passengerArr.splice(getindex, 1)

    return of({
      msg : `The passanger with id ${id} is Removed successfully!!!`,
      data : pass[0]
    })
  }

  Updatepass(pass : Ipassenger): Observable<Ires<Ipassenger>>{
    let getindex = this.passengerArr.findIndex(ele => ele.id === pass.id)
    this.passengerArr[getindex] = pass

    return of({
      msg : `The passanger with id ${pass.id} is Updated successfully!!!`,
      data : pass
    })
  }
}
