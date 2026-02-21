import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Imovie } from 'src/app/model/movie';
import { MovieService } from 'src/app/services/movie.service';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {
 isInEditMode : boolean = false 
 movieform !: FormGroup
 editid !: string
  constructor(
    private _movieservice : MovieService
  ) { }

  ngOnInit(): void {
    this.createmovieForm()
    this.editmoviecard()
  }

  createmovieForm(){
    this.movieform = new FormGroup({
      title : new FormControl(null, [Validators.required]),
      discription : new FormControl(null, [Validators.required]),
      movieUrl : new FormControl(null, [Validators.required]),
      rating : new FormControl(null, [Validators.required]),

    })
  }

  onmovieadd(){
    if(this.movieform.valid){
      let addobj : Imovie = this.movieform.value 
      this._movieservice.addmoviecards(addobj).subscribe({
        next: data =>{
          this.movieform.reset()
          this._movieservice.setaddmoviecards(
            {
              ...addobj,
            id: data.name
            }
          )
        },
        error: err =>{
          console.log(err);
          
        }
      })

    }
  }

  editmoviecard(){
    this._movieservice.editmoviecardObs$.subscribe(res=>{
      if(res){
        this.isInEditMode = true
        this.editid = res.id
        this.movieform.patchValue(res)
      }
    })
  }

  onupdatecard(){
    if(this.movieform.valid){
      let UPDATED_OBJ:Imovie ={
        ...this.movieform.value,
        id: this.editid
      }
      this._movieservice.updatemoviecard(UPDATED_OBJ).subscribe({
        next: data =>{
          this.isInEditMode = false
          this.movieform.reset()
          this._movieservice.setupdatedcard(UPDATED_OBJ)
        }
      })
    }
  }

}
