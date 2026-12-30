import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  Showcar1() {
    document.querySelector("#HomeCar1div")?.classList.remove("hidden");
    document.querySelector("#HomeCar2div")?.classList.add("hidden");
    document.querySelector("#HomeCar3div")?.classList.add("hidden");
    document.querySelector("#HomeCar4div")?.classList.add("hidden");
    document.querySelector("#button01")?.classList.add("text-white");
    document.querySelector("#button02")?.classList.remove("text-white");
    document.querySelector("#button03")?.classList.remove("text-white");
    document.querySelector("#button04")?.classList.remove("text-white");
  }
  Showcar2() {
    document.querySelector("#HomeCar1div")?.classList.add("hidden");
    document.querySelector("#HomeCar2div")?.classList.remove("hidden");
    document.querySelector("#HomeCar3div")?.classList.add("hidden");
    document.querySelector("#HomeCar4div")?.classList.add("hidden");
    document.querySelector("#button02")?.classList.add("text-white");
    document.querySelector("#button01")?.classList.remove("text-white");
    document.querySelector("#button03")?.classList.remove("text-white");
    document.querySelector("#button04")?.classList.remove("text-white");
  }
  Showcar3() {
    document.querySelector("#HomeCar1div")?.classList.add("hidden");
    document.querySelector("#HomeCar2div")?.classList.add("hidden");
    document.querySelector("#HomeCar3div")?.classList.remove("hidden");
    document.querySelector("#HomeCar4div")?.classList.add("hidden");
    document.querySelector("#button03")?.classList.add("text-white");
    document.querySelector("#button01")?.classList.remove("text-white");
    document.querySelector("#button02")?.classList.remove("text-white");
    document.querySelector("#button04")?.classList.remove("text-white");
  }
  Showcar4() {
    document.querySelector("#HomeCar1div")?.classList.add("hidden");
    document.querySelector("#HomeCar2div")?.classList.add("hidden");
    document.querySelector("#HomeCar3div")?.classList.add("hidden");
    document.querySelector("#HomeCar4div")?.classList.remove("hidden");
    document.querySelector("#button04")?.classList.add("text-white");
    document.querySelector("#button01")?.classList.remove("text-white");
    document.querySelector("#button02")?.classList.remove("text-white");
    document.querySelector("#button03")?.classList.remove("text-white");
  }  
}
