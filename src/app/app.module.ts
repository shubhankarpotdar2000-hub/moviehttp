import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MovieDashboardComponent } from './components/movie-dashboard/movie-dashboard.component';
import { MovieFormComponent } from './components/movie-form/movie-form.component';
import { MovieCardComponent } from './components/movie-card/movie-card.component';
import { MaterialModule } from './modules/material/material/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './modules/interceptor/auth.interceptor';
import { GetconfirmComponent } from './components/getconfirm/getconfirm.component';

@NgModule({
  declarations: [
    AppComponent,
    MovieDashboardComponent,
    MovieFormComponent,
    MovieCardComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule

  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
