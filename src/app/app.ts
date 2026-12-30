import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import {Home} from './home/home';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  underlinedhome() {
  document.querySelector(".homelink")?.classList.add("underline");
  document.querySelector(".aboutlink")?.classList.remove("underline");
  document.querySelector(".modelslink")?.classList.remove("underline");
  document.querySelector(".informationlink")?.classList.remove("underline");
  document.querySelector(".contactlink")?.classList.remove("underline");    
  }
  underlinedabout() {
    document.querySelector(".homelink")?.classList.remove("underline");
    document.querySelector(".aboutlink")?.classList.add("underline");
    document.querySelector(".modelslink")?.classList.remove("underline");
    document.querySelector(".informationlink")?.classList.remove("underline");
    document.querySelector(".contactlink")?.classList.remove("underline");
  }
  underlinedmodels() {
  document.querySelector(".homelink")?.classList.remove("underline");
  document.querySelector(".aboutlink")?.classList.remove("underline");
  document.querySelector(".modelslink")?.classList.add("underline");
  document.querySelector(".informationlink")?.classList.remove("underline");
  document.querySelector(".contactlink")?.classList.remove("underline");    
  }
  underlinedinformation() {
  document.querySelector(".homelink")?.classList.remove("underline");
  document.querySelector(".aboutlink")?.classList.remove("underline");
  document.querySelector(".modelslink")?.classList.remove("underline");
  document.querySelector(".informationlink")?.classList.add("underline");
  document.querySelector(".contactlink")?.classList.remove("underline");  
  }
  underlinedcontact() {
  document.querySelector(".homelink")?.classList.remove("underline");
  document.querySelector(".aboutlink")?.classList.remove("underline");
  document.querySelector(".modelslink")?.classList.remove("underline");
  document.querySelector(".informationlink")?.classList.remove("underline");
  document.querySelector(".contactlink")?.classList.add("underline");    
  }
}

