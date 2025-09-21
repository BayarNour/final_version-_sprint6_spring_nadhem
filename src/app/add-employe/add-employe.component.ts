import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { Poste } from '../model/poste.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-employe',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-employe.component.html',
  styleUrl: './add-employe.component.css'
})
export class AddEmployeComponent implements OnInit{
  
   newIdPoste! : number; 
  newPoste! : Poste; 
  newEmploye= new Employe();
  postes! :Poste[];
  message!:string;


  constructor(private employeService: EmployeService, private router :Router){

  }
  
 ngOnInit(): void {
  this.employeService.listePoste().subscribe((response: any) => {
    this.postes = response._embedded.postes; // ✅ on extrait le tableau
    console.log(this.postes); // doit afficher un tableau []
  });
}





  addEmploye(){ 
      this.newEmploye.poste = this.postes.find(pos => pos.idPoste == this.newIdPoste)!; 
      this.employeService.ajouterEmploye(this.newEmploye) 
    .subscribe(emp => { 
      console.log(emp); 
this.router.navigate(['employes']); 
      });  
  } 

}
