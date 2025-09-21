import { Injectable } from '@angular/core';
import { Employe } from '../model/employe.model';
import { Poste } from '../model/poste.model';
import { BehaviorSubject, Observable } from 'rxjs'; 
import { HttpClient, HttpHeaders } from '@angular/common/http'; 
import { PosteWrapper } from '../model/posteWrapped.model';
import { AuthService } from './auth.service';


const httpOptions = { 
headers: new HttpHeaders( {'Content-Type': 'application/json'} ) 
}; 
@Injectable({
  providedIn: 'root'
})
export class EmployeService {
 private   apiURL: string = 'http://localhost:8090/employe/api';

  private apiURLPoss: string = 'http://localhost:8090/employe/poss';



 employes!: Employe[];
 
 //employes: Employe[] = [];
  postes! : Poste[]; 
  constructor(private http : HttpClient,private authService : AuthService) {
   /* this.postes = [ {idPos : 1, nomPos : "Secretaire generale"}, 
                     {idPos : 2, nomPos : "Resource humaine"} ];  */

  /*  this.employes = [
      { idEmploye: 1, nomEmploye: "Alira ben salah", salaireEmploye: 2000.000, dateEmploye: new Date("01/14/2024"),poste:{idPos : 1, nomPos : "Secretaire generale"} },
      { idEmploye: 2, nomEmploye: "Youssef zaidi", salaireEmploye: 1800.000, dateEmploye: new Date("12/17/2024"),poste:{idPos : 2, nomPos : "Ressource humaine"} },
      { idEmploye: 3, nomEmploye: "Karim ben salah", salaireEmploye: 1900.000, dateEmploye: new Date("02/20/2024"),poste:{idPos : 2, nomPos : "Ressource humaine"} }
    ];*/
  }

listeEmployes(): Observable<Employe[]>{

    return this.http.get<Employe[]>(this.apiURL);
    }



  ajouterEmploye( emp: Employe):Observable<Employe>{
      /*  let jwt = this.authService.getToken(); 
      jwt = "Bearer "+jwt; 
      let httpHeaders = new HttpHeaders({"Authorization":jwt})  */
      return this.http.post<Employe>(this.apiURL, emp);
      }



  
      supprimerEmploye(id : number) {
        const url = `${this.apiURL}/${id}`;
       /* let jwt = this.authService.getToken(); 
        jwt = "Bearer "+jwt; 
        let httpHeaders = new HttpHeaders({"Authorization":jwt})  */
        return this.http.delete(url /*,  {headers:httpHeaders}*/);
        }

 
        consulterEmploye(id: number): Observable<Employe> {
          const url = `${this.apiURL}/${id}`;
         /*  let jwt = this.authService.getToken(); 
          jwt = "Bearer "+jwt; 
          let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
          return this.http.get<Employe>(url /*,{headers:httpHeaders}*/);
          }
          

    updateEmploye(emp :Employe) : Observable<Employe>
              {
                  /*let jwt = this.authService.getToken(); 
          jwt = "Bearer "+jwt; 
          let httpHeaders = new HttpHeaders({"Authorization":jwt})  */
              return this.http.put<Employe>(this.apiURL, emp /*,{headers:httpHeaders}*/);
              }
    

listePoste(): Observable<PosteWrapper> {
  /*const jwt = this.authService.getToken(); 
  const headers = new HttpHeaders({ Authorization: 'Bearer ' + jwt });*/
  return this.http.get<PosteWrapper>(this.apiURLPoss/*, { headers }*/);
}

 
 /*  consulterPostes(id:number): Poste{     
          return this.postes.find(pos => pos.idPos  == id)!; 
           } */



           rechercherParPoste(idPoste: number):Observable< Employe[]> { 
            const url = `${this.apiURL}/empPoste/${idPoste}`; 
            return this.http.get<Employe[]>(url); 
              } 

              
   rechercherParNom(nom: string):Observable< Employe[]> { 
            const url = `${this.apiURL}/empByName/${nom}`; 
              return this.http.get<Employe[]>(url); 
           } 

ajouterPoste(pos: Poste): Observable<Poste> {
 /* let jwt = this.authService.getToken(); 
  jwt = "Bearer " + jwt; 
  let httpHeaders = new HttpHeaders({"Authorization": jwt, 'Content-Type': 'application/json'});*/ 
  return this.http.post<Poste>(this.apiURLPoss, pos/*, { headers: httpHeaders }*/);
}

private employeSubject = new BehaviorSubject<Employe[]>([]);
  employes$ = this.employeSubject.asObservable();

  refreshEmployes(): void {
    this.listeEmployes().subscribe(events => {
      this.employeSubject.next(events);
    });
  }

}
 