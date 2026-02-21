import { Component, OnInit } from '@angular/core';
import { Imovie } from 'src/app/model/movie';
import { MovieService } from 'src/app/services/movie.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
movieArr : Imovie[] =[]
  constructor(
    private _movieservice: MovieService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._movieservice.fetchmoviedata().subscribe({
      next: data =>{
        this.movieArr = data 
        console.log(data);
        
      }
    })
    this.onaddmoviecard()
    this.onremovemoviecard()
    this.onupdatemoviecard()
  }

  onaddmoviecard(){
    this._movieservice.addmovieObs$.subscribe(res =>{
      this.movieArr.unshift(res)
      this._snackbar.opensnackbar(`The movie card with id ${res.id} is added successfully`)
    })
  }

  onremovemoviecard(){
    this._movieservice.removemoviecardObs$.subscribe(res=>{
      let getIndex = this.movieArr.findIndex(t =>t.id === res)
      this.movieArr.splice(getIndex, 1)
      this._snackbar.opensnackbar(`The card with id ${res} is removed successfully`)
    })
  }

  onupdatemoviecard(){
    this._movieservice.updatemoviecardObs$.subscribe(res=>{
      if(res){
        let getIndex = this.movieArr.findIndex(t=>t.id === res.id)
        this.movieArr[getIndex] = res
        this._snackbar.opensnackbar(`The movie card with id ${res.id} is updated successfully`)
      }
    })
  }

}
