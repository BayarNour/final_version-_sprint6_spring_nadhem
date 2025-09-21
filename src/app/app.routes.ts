import { Routes } from '@angular/router';
import { EmployesComponent } from './employes/employes.component';
import { AddEmployeComponent } from './add-employe/add-employe.component';
import { UpdateEmployeComponent } from './update-employe/update-employe.component';
import { RechercheParPosteComponent } from './recherche-par-poste/recherche-par-poste.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListePostesComponent } from './liste-postes/liste-postes.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { employeGuard } from './employe.guard';
import { RegisterComponent } from './register/register.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';

export const routes: Routes = [
    {path: "employes", component : EmployesComponent},
    {path: "add-employe", component : AddEmployeComponent, canActivate:[employeGuard]},
    {path: "updateEmploye/:id",  component: UpdateEmployeComponent},
    {path: "rechercheParPoste", component : RechercheParPosteComponent},
     {path: "rechercheParNom", component : RechercheParNomComponent}, 
     {path: "listePoste", component : ListePostesComponent}, 
     {path:  'login', component: LoginComponent},
      {path:  'app-forbidden', component: ForbiddenComponent}, 
      {path:'register',component: RegisterComponent}, 
       { path: 'verifEmail', component: VerifEmailComponent }, 
     {path: "", redirectTo: "employes", pathMatch: "full"}   
];
