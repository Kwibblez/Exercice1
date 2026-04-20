let somme = 0; 
for (let i = 1; i < 101; i++) {
  somme += i ;
}
console.log(somme);


2

let somme = 0; 
for (let i = 1; i < 1001 ; i++) {
	if (i % 13 != 0){
		somme += i ;}	
}
console.log(somme);

/*3 Syracuse*/
let somme = 1000; 
let compter = 0;
while (somme != 1) {
	compter ++; 
	if (somme > 0){
		if (somme%2 == 0) {
			somme = somme/2 ;
			}
		else {
		somme = somme*3+1}
	}
}
console.log(compter);

/*4 idem mais stocker les num*/
let somme = 1000; 
let compter = 0;
let nombres = []
while (somme != 1) {
	compter ++; 
	if (somme > 0){
		if (somme%2 == 0) {
			somme = somme/2 ;
			nombres.push(somme);
			}
		else {
		somme = somme*3+1;
		nombres.push(somme);}
	}
}
console.log(nombres);