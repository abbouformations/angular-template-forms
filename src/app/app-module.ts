import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';
import { App } from './app';
import { Textcomponent } from './textcomponent/textcomponent';
import { Imagecomponent } from './imagecomponent/imagecomponent';
import { Employee } from './employee/employee';
import { Inscription } from './inscription/inscription';
import { AppRoutingModule } from './app-routing-module';

@NgModule({
  declarations: [App, Textcomponent, Imagecomponent, Employee, Inscription],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}
