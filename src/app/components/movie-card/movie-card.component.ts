import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Imovie } from 'src/app/model/movie';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { MovieService } from 'src/app/services/movie.service';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent implements OnInit {
  @Input()movieInfo!: Imovie
  constructor(
    private _matdialog: MatDialog,
    private _movieservice : MovieService
  ) { }

  ngOnInit(): void {
  }

  onRemovecard(id: string){
    let matconfig = new MatDialogConfig()
    matconfig.data = `Are you sure you want to remove this data with id ${id}`
    matconfig.width = '400px'

    let matref = this._matdialog.open(GetconfirmComponent, matconfig)
    .afterClosed().subscribe(flag=>{
      if(flag){
        this._movieservice.removemoviecard(id).subscribe({
          next: data =>{
            this._movieservice.setremovecard(id)
          },
          error: err =>{
            console.log(err);
            
          }
        })
      }
    })
  }


  onedit(card: Imovie){
    this._movieservice.editmoviecard(card)
  }

}
