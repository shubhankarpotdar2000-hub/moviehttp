import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Imovie } from '../model/movie';
import { SpinnerService } from './spinner.service';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  constructor(
    private _http : HttpClient,
    private _spinner : SpinnerService
  ) { }

  BASE_URL : string = environment.BASE_URL
  MOVIE_URL: string = `${this.BASE_URL}/movie.json`


  private addmovieSub$: Subject<Imovie> = new Subject<Imovie>()
  addmovieObs$: Observable<Imovie> = this.addmovieSub$.asObservable()

  
  private removemoviecardSub$: Subject<string> = new Subject<string>()
  removemoviecardObs$: Observable<string> = this.removemoviecardSub$.asObservable()

  private editmoveicardsub$: Subject<Imovie> = new Subject<Imovie>()
  editmoviecardObs$: Observable<Imovie> = this.editmoveicardsub$.asObservable()

  private updatemoviecardSub$: Subject<Imovie> = new Subject<Imovie>()
  updatemoviecardObs$: Observable<Imovie> = this.updatemoviecardSub$.asObservable()



  fetchmoviedata():Observable<any>{
    return this._http.get<any>(`${this.MOVIE_URL}`).pipe(
      map((obj:any)=>{
        let movieArr:Imovie[] = []
        for (const key in obj) {
         movieArr.push({
          ...obj[key],
          id:key
         })
          
          
        }
        return movieArr
      })
    )
  }


  addmoviecards(card: Imovie): Observable<any>{
    return this._http.post<any>(this.MOVIE_URL,card)
  }
  setaddmoviecards(card: Imovie){
    this.addmovieSub$.next(card)
  }


  //  removemoviecard(card: string):Observable<any>{
  //   let REMOVE_URL = `(${this.BASE_URL}/movie/${card}.json)`
  //   return this._http.delete<any>(REMOVE_URL)

  // }

  removemoviecard(card: string): Observable<any>{
  let REMOVE_URL = `${this.BASE_URL}/movie/${card}.json`
  return this._http.delete<any>(REMOVE_URL)
}

  setremovecard(card:string){
    this.removemoviecardSub$.next(card)
  }


  editmoviecard(card:Imovie){
    this.editmoveicardsub$.next(card)
  }

  updatemoviecard(card: Imovie):Observable<any>{
    let UPDATE_URL: string = `${this.BASE_URL}/movie/${card.id}.json`
    return this._http.patch<any>(this.MOVIE_URL,card)
  }

  setupdatedcard(card: Imovie){
    this.updatemoviecardSub$.next(card)
  }
}
