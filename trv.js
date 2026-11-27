function  verif(){
    let c=document.getElementById("c").value;
    let n=document.getElementById("n").value;
    let p=document.getElementById("p").value;
    let d=document.getElementById("d").value;
    let e=document.getElementById("e").value;
    let m=document.getElementById("m").value;
    let t=document.getElementById("t").value;
    let g1=document.getElementById("g1").checked;
    let g2=document.getElementById("g2").checked;
    let adr=document.getElementById("adr").value;
    let gov=document.getElementById("gov").value;
    if(isNaN(c) || c.length!=8 ||(c[0]!="1" && c[0]!="0"))
    {
        alert("Donner votre cin correct slv!");
        document.getElementById("c").style.backgroundColor="red";
        return false;
    }
    else{
         document.getElementById("c").style.backgroundColor="lightgreen";

    }
   if(alpha(n)==false || n.length<3|| n.length>20 )
    {
        alert("Donner votre Nom correct slv!");
        document.getElementById("n").style.backgroundColor="red";
        return false;
    }
      else{
         document.getElementById("n").style.backgroundColor="lightgreen";

    }
    if(alpha(p)==false || p.length<3|| p.length>20 )
    {
        alert("Donner votre Prénom correct slv!");
        document.getElementById("p").style.backgroundColor="red";
        return false;
    } 
      else{
         document.getElementById("p").style.backgroundColor="lightgreen";

    }
    if(d=="")
    {
        alert("Donner votre Date de naissance slv!");
         document.getElementById("d").style.backgroundColor="red";
        return false;
    }
      else{
         document.getElementById("d").style.backgroundColor="lightgreen";

    }
    let e1=e.substring(0,e.indexOf("@"));
    let e2=e.substring(e.indexOf("@")+1,e.lastIndexOf("."));
    let e3=e.substring(e.lastIndexOf(".")+1);
    if(e.length>50 ||e1.length<3 || alphanum(e1)==false || e2.length<3 || alphanum(e2)==false || e3.length<2 || e3.length>4 || alpha(e3)==false)
      {
        alert("Donner votre email correct slv!");
        document.getElementById("e").style.backgroundColor="red";
        return false;
    }
      else{
         document.getElementById("e").style.backgroundColor="lightgreen";

    }
    if(m.length!=6 || verifmdp(m)==false)
          {
        alert("Donner votre mot de passe correct slv!");
        document.getElementById("m").style.backgroundColor="red";
        return false;
    }
      else{
         document.getElementById("m").style.backgroundColor="lightgreen";

    }
    if(isNaN(t) || t.length!=8 || t[0]=="0" || t[0]=="6"|| t[0]=="1")
          {
        alert("Donner votre numéro de téléphone correct slv!");
        document.getElementById("t").style.backgroundColor="red";
        return false;
    }
      else{
         document.getElementById("t").style.backgroundColor="lightgreen";

    }
    if(g1==false && g2==false)
    {
        alert("Sélection obligatoire du genre slv!");
        return false; 
    }
    if (adr.length < 25 || adr[0]< "1" || adr[0]> "9")
    {
    alert(" Donner votre adresse correcte slv!");
    document.getElementById("adr").style.backgroundColor = "red";
    return false;
    }
      else{
         document.getElementById("adr").style.backgroundColor="lightgreen";

    }
    if(gov=="")
    {
        alert("Sélection obligatoire du gouvernorat slv!");
        document.getElementById("gov").style.backgroundColor = "red";
        return false; 
    }
      else{
         document.getElementById("gov").style.backgroundColor="lightgreen";

    }
}
function alpha(ch)
{
    let i=0;
    ch=ch.toUpperCase();
    while(i<ch.length && (ch[i]>="A" && ch[i]<="Z"))
    {i=i+1;}
    return i==ch.length;
}
function alphanum(ch)
{
    let i=0;
    ch=ch.toUpperCase();
    while(i<ch.length && ((ch[i]>="A" && ch[i]<="Z") || (ch[i]>="0" && ch[i]<="9")))
    {i=i+1;}
    return i==ch.length;
}
function verifmdp(ch)
{
    let maj = 0;
    let min = 0;
    let chif = 0;
    let i = 0;

    while (i < ch.length)
    {
        if (ch[i]>="A " && ch[i]<="Z") {
            maj=maj+1;
        }
        else if (ch[i]>="a" && ch[i]<="z") {
            min=min+1;
        }
        else if (ch[i]>="0" && ch[i]<="9") {
            chif=chif+1;
        }
        i=i+1;
    }
    return (maj>=1 && min>=1 && chif>=1);
}
function affichedate()
{
    let d=new Date();
    let j=d.getDate();
    let m=d.getMonth()+1;
    let a=d.getFullYear();
    document.getElementById("dates").innerHTML=j+"/"+m+"/"+a;
}
function changeim()
{
    document.getElementById("image").src="vet.jpg";
}
function retim()
{
    document.getElementById("image").src="Unso1.jpg";

}