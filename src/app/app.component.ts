import { Component, OnInit } from '@angular/core';
import { SpinnerService } from './services/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'moviehttp';
  isLoading: boolean = false

  constructor(
    private _spinner: SpinnerService
  ){}

  ngOnInit(): void {
    this._spinner.setspinnerstatus$.subscribe(flag=>{
      
        this.isLoading = flag
      }
    )
  }


}
