import { Component, OnInit } from '@angular/core';
import { EmployeService } from '../services/employe.service';
import { Poste } from '../model/poste.model';
import { Employe } from '../model/employe.model'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UpdatePosteComponent } from '../update-poste/update-poste.component';

@Component({
  selector: 'app-liste-postes',
  standalone: true,
  imports: [FormsModule, CommonModule,UpdatePosteComponent],
  templateUrl: './liste-postes.component.html',
  styles: ``
})
export class ListePostesComponent implements OnInit {
  employe: Employe[] = [];
  postes!: Poste[]; // Initialiser avec un tableau vide pour éviter le undefined
updatedPos:Poste = {"idPoste":null,"nomPoste":""}; 
ajout:boolean=true; 
  constructor(private employeService: EmployeService) { }

  ngOnInit(): void {
    this.employeService.listePoste().
      subscribe(poste => {
        this.postes = poste._embedded.postes;
        console.log(poste);
      });
  }

  chargerPostes() {
      this.employeService.listePoste().
    subscribe(gen => {this.postes = gen._embedded.postes;
    console.log(gen);
    });
  }

 /* chargerEmploye() {
    this.employeService.listeEmployes().subscribe({
      next: (emp) => {
        this.employe = emp;
        console.log("Employés chargés:", emp);
      },
      error: (err) => {
        console.error("Erreur lors du chargement des employés:", err);
      }
    });
  }*/


posteUpdated(pos:Poste){ 
console.log("Poste updated event",pos); 
this.employeService.ajouterPoste(pos). 
subscribe( ()=>  this.chargerPostes()); 
} 



updatePos(pos:Poste) { 
this.updatedPos=pos; 
this.ajout=false;  
} 

}