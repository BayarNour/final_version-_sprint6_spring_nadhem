
import { Component, OnInit } from '@angular/core';
import { Employe } from '../model/employe.model';
import { CommonModule } from '@angular/common';
import { EmployeService } from '../services/employe.service';
import { RouterLink } from '@angular/router';
import { Poste } from '../model/poste.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-employes',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './employes.component.html',
 
})
export class EmployesComponent  implements OnInit{
   employes?:Employe[];
 
 constructor(private employeService: EmployeService,public authService: AuthService) { 
  // this.employes = this.employeService.listeEmployes(); 
   
     }

     ngOnInit():void{
      this.chargerEmploye();
      

     }


     chargerEmploye(){
      this.employeService.listeEmployes().subscribe(emp => {
      console.log(emp);
      this.employes = emp;
      }); 
      }
      

   supprimerEmploye(e:Employe)
    {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
    this.employeService.supprimerEmploye(e.idEmploye!).subscribe(() => {
    console.log("employe supprimé");
    this.chargerEmploye();

    });
    } 


    } 
