import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title ="Home Compenent";
  url1="https://media1.tenor.com/m/ltAmsk0DwWcAAAAd/eternal-fire-selena-gomez.gif";
  url2="https://media1.tenor.com/m/fTSMFFNrleIAAAAC/selena-gomez-kiss.gif";
  url=this.url1;
  changelogo = ()=>{      
  this.url =(this.url===this.url1)?this.url2:this.url1;
  }
}
