import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { Employe } from '../model/employe.model';
import { Poste } from '../model/poste.model';

@Component({
  selector: 'app-update-employe',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-employe.component.html',
  styles: ``
})
export class UpdateEmployeComponent  implements OnInit  {

postes! : Poste[]; 
updatedPosId! : number; 

 currentEmploye = new Employe(); 
   
  constructor(private activatedRoute: ActivatedRoute,
      private router :Router, 
              private employeService: EmployeService) { } 


ngOnInit(): void {
  // Charger la liste des postes
  this.employeService.listePoste().subscribe((response: any) => {
    this.postes = response._embedded.postes;
    console.log("Liste des postes :", this.postes);
  });

  // Charger les infos de l'employé à modifier
  const id = this.activatedRoute.snapshot.params['id'];
  this.employeService.consulterEmploye(id).subscribe(emp => {
    this.currentEmploye = emp;
    this.updatedPosId = emp.poste?.idPoste ?? 0;
  });
}



updateEmploye() { 
this.currentEmploye.poste = this.postes. 
find(cat => cat.idPoste == this.updatedPosId)!; 
this.employeService.updateEmploye(this.currentEmploye).subscribe(prod => { 
this.router.navigate(['employes']); } 
); 
} 




}
