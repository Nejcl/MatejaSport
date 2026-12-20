import { Component, OnInit, AfterViewInit, ViewEncapsulation } from '@angular/core';
import { DatabaseService } from '../database.service';
import UrnikJson from '../../urnik.json';

@Component({
  selector: 'app-urnik',
  templateUrl: './urnik.component.html',
  styleUrls: ['./urnik.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class UrnikComponent implements OnInit,AfterViewInit {

  Hours = [5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21];
  Vadba: Array<{dan:string, od:string, do:string, naziv: string, vodi:string, color:string}>;

backupUrnik = [{"id":"330","dan":"\u010detrtek","od":"16:30","do":"17:30","naziv":"PILATES","vodi":"Maja J.","color":"#f1e648"},{"id":"321","dan":"petek","od":"18:30","do":"19:30","naziv":"I.F.T.","vodi":"zbiramo prijave","color":"#49e449"},{"id":"346","dan":"\u010detrtek","od":"20:30","do":"21:30","naziv":"PILATES","vodi":"Ma\u0161a","color":"#f1e648"},{"id":"340","dan":"sreda","od":"18:15","do":"19:15","naziv":"IFT - PUMP","vodi":"Tja\u0161a","color":"#e85858"},{"id":"375","dan":"\u010detrtek","od":"18:30","do":"19:30","naziv":"TNZ","vodi":"Mateja","color":"#03c8ff"},{"id":"356","dan":"torek","od":"19:00","do":"20:00","naziv":"I.F.T.","vodi":"Mateja","color":"#49e449"},{"id":"360","dan":"sreda","od":"17:15","do":"18:15","naziv":"TEKA\u0160KA VADBA","vodi":"Mateja 17:30","color":"#3a92d7"},{"id":"371","dan":"torek","od":"20:10","do":"21:10","naziv":"PILATES","vodi":"Mateja","color":"#f1e648"},{"id":"372","dan":"ponedeljek","od":"05:30","do":"06:30","naziv":"IFT - PUMP","vodi":"Ale\u0161","color":"#e85858"},{"id":"373","dan":"nedelja","od":"19:35","do":"20:35","naziv":"PILATES","vodi":"Mateja","color":"#f1e648"},{"id":"374","dan":"ponedeljek","od":"16:00","do":"17:00","naziv":"PILATES","vodi":"Maja J.","color":"#f1e648"},{"id":"393","dan":"torek","od":"08:30","do":"09:30","naziv":"IFT BASIC","vodi":"zbiramo prijave","color":"#c28ef1"},{"id":"378","dan":"\u010detrtek","od":"17:30","do":"18:30","naziv":"IFT BASIC","vodi":"Maja J.","color":"#c28ef1"},{"id":"379","dan":"ponedeljek","od":"17:30","do":"18:30","naziv":"PILATES","vodi":"Maja J.","color":"#f1e648"},{"id":"380","dan":"nedelja","od":"18:30","do":"19:30","naziv":"IFT - PUMP","vodi":"Mateja","color":"#e85858"},{"id":"382","dan":"ponedeljek","od":"19:40","do":"20:40","naziv":"TNZ","vodi":"Mateja","color":"#03c8ff"},{"id":"383","dan":"sreda","od":"06:45","do":"07:45","naziv":"PILATES","vodi":"zbiramo prijave","color":"#f1e648"},{"id":"384","dan":"torek","od":"18:00","do":"19:00","naziv":"IFT BASIC","vodi":"Maja J.","color":"#c28ef1"},{"id":"385","dan":"sreda","od":"20:20","do":"21:20","naziv":"TNZ","vodi":"Mateja","color":"#03c8ff"},{"id":"386","dan":"sreda","od":"05:30","do":"06:30","naziv":"I.F.T.","vodi":"Eva","color":"#49e449"},{"id":"387","dan":"ponedeljek","od":"18:30","do":"19:30","naziv":"I.F.T.","vodi":"Mateja","color":"#49e449"},{"id":"389","dan":"\u010detrtek","od":"08:30","do":"09:30","naziv":"PILATES","vodi":"Mateja","color":"#f1e648"},{"id":"391","dan":"\u010detrtek","od":"19:30","do":"20:30","naziv":"IFT - PUMP","vodi":"Mateja","color":"#e85858"},{"id":"395","dan":"torek","od":"17:00","do":"18:00","naziv":"IFT BASIC","vodi":"Maja J.","color":"#c28ef1"},{"id":"392","dan":"sreda","od":"19:15","do":"20:15","naziv":"PILATES","vodi":"Mateja","color":"#f1e648"}]



  constructor(private dbService: DatabaseService) {
    //this.Vadba = UrnikJson;
   }

  ngOnInit() {
    this.dbService.readUrnik().subscribe(
      (data) => {
        this.Vadba = data;
        this.showUrnik();
       },
       (error) =>{
        this.Vadba = this.backupUrnik;
        this.showUrnik();
       }
    );


   }

  ngAfterViewInit(){
   // this.showUrnik();

        let top = document.getElementById('top');
        if (top !== null) {
          top.scrollIntoView();
          top = null;
        }
  }

  showUrnik(){
    var uraHTML = 'color: black;font-weight: 600; margin-left:10px;margin-top:5px; font-size:12px;opacity: 0.7;';
    var vadbaHTML = 'color: black;font-weight: 600; margin-left:10px;margin-top:5px; font-size:14px ';
    var vodiHTML = 'color: black;font-weight: 600; font-size:12px;position:absolute;bottom:5px;right:5px';

    let usedHours: boolean[] = [false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false];


    this.Vadba.forEach(element => {

      let ura = element.od.split(':');
      if(ura[0][0] == '0')
      {
        ura[0] = ura[0][1];
      }
      element.od = ura[0] + ":" + ura[1];

      if(+ura[1] >= 30){usedHours[+ura[0]] = true;}
      else{usedHours[+ura[0]-1] = true;}

      let ura2 = element.do.split(':');
      if(ura2[0][0] == '0')
      {
        ura2[0] = ura2[0][1];
      }
      element.do = ura2[0] + ":" + ura2[1];

     if(+ura2[1] > 30){usedHours[+ura2[0]] = true;}
     else{usedHours[+ura2[0]-1] = true;}

      let offset = (+ura[1] / 60 * 100 - 50)*0.63;
      let duration =(((+ura2[0] - +ura[0]) * 100) - (offset) + ((+ura2[1] / 60 * 100)-50)*0.63)*0.63;
      document.getElementById(element.dan + '-' + ura[0] ).innerHTML =
      `<div style="width:100%;position:absolute; top:${offset}px;left:0px; height:${duration}px;background-color: ${element.color};
      text-align:left; font-family: 'Roboto'; ">
        <div style="${uraHTML}">
        ${element.od}-${element.do}</div>
        <div style="${vadbaHTML}"> ${element.naziv.toUpperCase()}</div>
        <div style="${vodiHTML}">${element.vodi}</div>
     </div>`;

    });

    for (let index = 0; index < usedHours.length; index++) {
      if(!usedHours[index] && index >= 5 && index <= 21)
      {
        document.getElementById('ura-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('ponedeljek-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('torek-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('sreda-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('četrtek-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('petek-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('sobota-' + index.toString()).setAttribute('style', 'height:15px');
        document.getElementById('nedelja-' + index.toString()).setAttribute('style', 'height:15px');
      }

    }




   // document.getElementById('10').setAttribute('style', 'border-bottom:4px solid black');
  }


}
/*

     let ura = element.od.split(':');
      let ura2 = element.do.split(':');
      let offset = (+ura[1] / 60 * 100 - 50);
      let duration =(((+ura2[0] - +ura[0]) * 100) - (offset) + (+ura2[1] / 60 * 100)-50)/;
      document.getElementById(element.dan + '-' + ura[0] ).innerHTML =
      `<div style="width:100%;position:absolute; top:${offset}%;left:0px; height:${duration}%;background-color: ${element.color};
      text-align:left; font-family: 'Roboto'; ">
        <div style="${uraHTML}">
        ${element.od}-${element.do}</div>
        <div style="${vadbaHTML}"> ${element.naziv.toUpperCase()}</div>
        <div style="${vodiHTML}">${element.vodi}</div>
     </div>`;

     */
