import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [FormsModule, CommonModule,SearchFilterPipe],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``
})
export class RechercheParNomComponent  implements OnInit{
  nomEmploye! : string; 
    employe : Employe[]=[];
  employes!: Employe[]; 
  searchTerm: string = '';

 constructor(private employeService : EmployeService) { } 

 ngOnInit(): void { 
   this.employeService.listeEmployes().subscribe(emps => { 
console.log(emps); 
this.employes = emps; 
}); 
  } 

  


  
}
