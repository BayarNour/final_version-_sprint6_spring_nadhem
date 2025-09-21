import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Employe } from '../model/employe.model';
import { Poste } from '../model/poste.model';
import { EmployeService } from '../services/employe.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-recherche-par-poste',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-poste.component.html',
  styles: ``
})
export class RechercheParPosteComponent {
  employes! : Employe[];
  IdPoste!:number;
  postes! :Poste[]; 

 constructor(private employeService: EmployeService) { 
  // this.employes = this.employeService.listeEmployes(); 
   
     }
  ngOnInit(): void { 
 this.employeService.listePoste().subscribe((response: any) => {
    this.postes = response._embedded.postes; // ✅ on extrait le tableau
    console.log(this.postes); // doit afficher un tableau []
  });
  } 



  onChange() { 
     this.employeService.rechercherParPoste(this.IdPoste).
    subscribe(postes =>{this.employes=postes}); 
    } 


    
     
    chargerEmploye(){
      this.employeService.listeEmployes().subscribe(emp => {
      console.log(emp);
      this.employes = emp;
      }); 
      }
      
}
