function cambiarcuerpo(elemento){

    const cuepoantes=document.getElementById("cuerpo");
    var nuevocuerpo="";

if(elemento==1){
    nuevocuerpo=`
    <section class="opciones">

                    <header class="contend">
                        <p>SISTEMA DE PAGOS <br> "CODEPER"</p>
                    </header>
        
                    <div class="opciones">
                    <a href="#" class="tile" onclick="cambiarcuerpo(201)">
                        <div class="tile-tittle">Administración</div>
                        <div class="tile-icon">
                            <i class='bx bx-notepad fa-fw'></i></i>
                            <p>5 Registrados</p>
                        </div>
                    </a>
    
                    <a href="#" class="tile" onclick="cambiarcuerpo(301)">
                        <div class="tile-tittle">Ventas</div>
                        <div class="tile-icon">
                            <i class='bx bx-spreadsheet fa-fw'></i>
                            <p>9 Registrados</p>
                        </div>
                    </a>
    
                    <a href="#" class="tile" onclick="cambiarcuerpo(401)">
                        <div class="tile-tittle">servicios</div>
                        <div class="tile-icon">
                            <i class='bx bxs-user-detail fa-fw'></i></i>
                            <p>10 Registrados</p>
                        </div>
                    </a>

                    <a href="#" class="tile" onclick="cambiarcuerpo(501)">
                        <div class="tile-tittle">Compras</div>
                        <div class="tile-icon">
                            <i class='bx bxs-store fa-fw'></i>
                            <p>10 Registrados</p>
                        </div>
                    </a>
                </div>
                </section>
    `
}
if(elemento==201){
    nuevocuerpo=`
    <center><div>
        <br>MES
        <select name="" id="">
            <option selected disabled value="">Escoger...</option>
            <option value="">ENERO</option>
            <option value="">FEBRERO</option>
            <option value="">MARZO</option>
            <option value="">ABRIL</option>
            <option value="">MAYO</option>
            <option value="">JUNIO</option>
            <option value="">JULIO</option>
            <option value="">AGOSTO</option>
            <option value="">SETIEMBRE</option>
            <option value="">OCTUBRE</option>
            <option value="">NOVIEMBRE</option>
            <option value="">DICIEMBRE</option>
        </select>
       <td>SEMANA
        <select name="" id="">
            <option selected disabled value="">Escoger...</option>
            <option value="">1</option>
            <option value="">2</option>
            <option value="">3</option>
            <option value="">4</option>
        </select>
        </td>
        </div>

        
        <div class="div_datos">


        <table border="0">
            
            <thead>
            <tr align="center">
                <td>N°</td>
                <td>PERSONAL</td>
                <td>CARGO</td>
                <td>PAGO</td>
                <td>BANCO</td>
                <td>NUMERO DE CUENTA</td>
                
                <td>BONO</td>
                
                <td>FECHA</td>
                <td>EMPRESA</td>
            </tr align="center">
            </thead>

            <tr>
                <td>1</td>
                <td>JOHANA POLINO </td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                06/05/2023
                </td>
                <td>
                    CODEPER
                </td>
            </tr>

            <tr class="filas_tabla_2">

                <td>2</td>
                <td>PIERO ZEVALLOS </td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>

            <tr>
                <td>3</td>
                <td>JAMIEL ROJAS</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>
            <tr class="filas_tabla_2">
                <td>4</td>
                <td>JHON PUENTE SALVADOR</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>

            <tr>
                <td>5</td>
                <td>KENYI HIDALGO</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>

            
            <tr class="filas_tabla_2">
                <td>6</td>
                <td>MERARI POLINO </td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>
            <tr>
                <td>7</td>
                <td>SESI POLINO </td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
   
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>
            <tr class="filas_tabla_2">
                <td>8</td>
                <td>SAUL ZAVALLOS</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>
            <tr>
                <td>9</td>
                <td>ANDERS </td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>

                <td>3654210572592</td><td>S/150</td>
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>


            <tr class="filas_tabla_2">
                <td>10</td>
                <td>FIORELA PAWER PALOMINO ROJAS </td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                06/05/2023
                </td>
                <td>
                    CODEPER
                </td>
            </tr>
            <tr>
                <td>11</td>
                <td>ALAN SIPION</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                </td>
            </tr>
            <tr class="filas_tabla_2">
                <td>12</td>
                <td>DIANA SIPION</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                </td>
            </tr>
            <tr>
                <td>13</td>
                <td>MILAGROS JHASMINA PRUDENCIO AQUINO</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>
            <tr class="filas_tabla_2">
                <td>14</td>
                <td>BRENDA MELGAREJO JULCA</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>
            <tr>
                <td>15</td>
                <td>CONTRATISTAS - INEPRO SAC</td>
                <td>
                    ADMINISTRADOR GENERAL
                </td>
                <td>1000</td>
                <td>
                    BCP
                </td>
                <td>3654210572592</td><td>S/150</td>
                
                
                <td>
                    06/05/2023
                    </td>
                    <td>
                        CODEPER
                    </td>
            </tr>

        </table>
    </div></center>
    </div>
    `
}
if(elemento==202){
    nuevocuerpo=`
    <div class="div_formulario">
        <table  id="formulario" style="margin: 0 auto; ">
            <h2 class="titulo_form" for="#">AGREGAR NUEVO PERSONAL</h2>
            

            <tr>
                <td>Nº: </td><td><input type="text" placeholder="Automático" name=""></td>  <td>Numero de cuenta:</td><td><input type="text" placeholder="Numero de cuenta" name=""></td>
            </tr>
            <tr>
                <td>Categoria:</td><td><input type="text" placeholder="Tipo de servicio" name=""></td>    <td>Fecha a pagar</td>
                <td>
                <input type="date" class="form-control" id="validationDefault02" value="" required /></td>
            </tr>
            <tr>
                <td>Tipo de servicio: </td>
                <td>
                    <select name="selected">
                        <option selected disabled value="">Escoger...</option>
                        <option>DIRECTOR(A) CV</option>
                        <option>DIRECTOR PRODUCTIVO</option>
                        <option>AISTENTE SOPORTE</option>
                        <option>ASISTENTE MARKETING</option>
                        <option>ASISSTENTE CV</option>
                        <option>CERTIFICADOS EXTERNOS</option>
                        <option>ADMINISTRADOR</option>
                        <option>CONTADOR</option>
                        <option>ASISTENTE DE CERTIFICACION</option>
                        <option>SERVICIOS MULTIPLES</option>
                    </select>
                </td>

                <td>Monto</td><td><input type="text" placeholder="S/" name=""></td>


            </tr>
            <tr>
                <td>Títular: </td><td><input type="text" placeholder="Titular" name=""></td>  <td>Empresa</td><td><input type="text" placeholder="CODEPER" name=""></td>
            </tr>
            <tr>
                <td>Numero de servicio: </td><td><input type="text" placeholder="Numero de servicio" name=""></td>   <td>Fecha de ingreso: </td>
                <td>
                    <input type="date" class="form-control" id="validationDefault02" value="" required /></td>
            </tr>
            <tr>
                <td>Banco: </td>
                <td>
                    <select name="selected">
                            <option>BCP</option>
                            <option>BN</option>
                            <option>BBVA</option>
                            <option>ScotiaBank</option>
                    </select>
                </td>

                <td><button type="submit" >GUARDAR</button></td>
                <td><button type="submit" >LIMPIAR</button></td>
            </tr>
            
                 
            
        </table>

    </div>

    `
}

if(elemento==301){
    nuevocuerpo=`
    <div class="div_datos">
        <table  id="table" style="margin: 0 auto; " border="0">
            <h2 class="titulo_form" for="#">EQUIPO DE VENTAS</h2>
        <thead>
        <tr>
            <td>#</td>
            <td>SUPERVISOR:</td>
            <td>NOMBRES Y APELLIDOS:</td>
            <td>FECHA:</td>
            <td>DNI:</td>
            <td>N° PERSONAL:</td>
            <td>N° TRABAJO:</td>
            <td>BANCO: </td>
            <td>CUENTA: </td>
            <td>MODELO DE CELULAR: </td>
            <td>USUARIO: </td>
            <td>CLAVE: </td>
            <td>EMPRESA: </td>
            <td>ID EQUIPOS: </td>
        </tr>
        </thead>

        <tbody class="form-tabla">
        <tr>
            <td>01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper001</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER001</td>
        </tr>
        <tr class="filas_tabla_2">
            <td >01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper002</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER002</td>
        </tr>
        <tr >
            <td>01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper003</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER003</td>
        </tr>
        <tr class="filas_tabla_2">

            <td>01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper004</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER004</td>
        </tr>
        <tr>
            <td>01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper005</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER005</td>
        </tr>
        <tr class="filas_tabla_2">

            <td>01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper006</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER006</td>
        </tr>
        <tr>
            <td>01</td>
            <td>Mercedes</td>
            <td>Luz Maria</td>
            <td>08-05-2023</td>
            <td>71619773</td>
            <td>934423066</td>
            <td>913748568</td>
            <td>BCP</td>
            <td>365344230663467</td>
            <td>POCO 4X</td>
            <td>Codeper007</td>
            <td>234567</td>
            <td>CODEPER</td>
            <td>CODEPER007</td>
        </tr>
    </tbody>
    </table>
</div>
    `
}
if(elemento==302){
    nuevocuerpo=`
    <div>
                    <h2 class="titulo_form" for="#">Resumen de equipo de ventas</h2>
                    <td>Seleccionar equipo: </td>
                            <td>
                                <select name="selected">
                                        <option>Equipo101</option>
                                        <option>Equipo201</option>
                                        <option>Equipo301</option>
                                        <option>Equipo401</option>
                                        <option>Equipo501</option>
                                        <option>Equipo601</option>
                                </select>
                            </td>
                </div>

                <div class="div_datos">
                    <table  id="table" style="margin: 0 auto; " border="0"> 
                    <thead>
                    <tr>
                        <td>#</td>
                        <td>SUPERVISOR:</td>
                        <td>NOMBRES Y APELLIDOS:</td>
                        <td>FECHA:</td>
                        <td>DNI:</td>
                        <td>N° PERSONAL:</td>
                        <td>N° TRABAJO:</td>
                        <td>BANCO: </td>
                        <td>CUENTA: </td>
                        <td>MODELO DE CELULAR: </td>
                        <td>USUARIO: </td>
                        <td>CLAVE: </td>
                        <td>EMPRESA: </td>
                        <td>ID EQUIPOS: </td>
                    </tr>
                    </thead>
    
                    <tbody class="form-tabla">
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper001</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER001</td>
                    </tr>
                    <tr class="filas_tabla_2">

                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper002</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER002</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper003</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER003</td>
                    </tr>
                    <tr class="filas_tabla_2">

                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper004</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER004</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper005</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER005</td>
                    </tr>
                    <tr class="filas_tabla_2">

                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper006</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER006</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>08-05-2023</td>
                        <td>71619773</td>
                        <td>934423066</td>
                        <td>913748568</td>
                        <td>BCP</td>
                        <td>365344230663467</td>
                        <td>POCO 4X</td>
                        <td>Codeper007</td>
                        <td>234567</td>
                        <td>CODEPER</td>
                        <td>CODEPER007</td>
                    </tr>
                </tbody>
                </table>
            </div>
    `
}
if(elemento==303){
    nuevocuerpo=`<div class="div_formulario">
    <table  id="formulario" style="margin: 0 auto; ">
        <h2 class="titulo_form" for="#">AGREGAR EQUIPO</h2>

        <tr>
            <td>SUPERVISOR: </td><td><input class="form" type="text" placeholder="automatico" name=""></td>
            <td>NOMBRES Y APELLIDOS: </td><td><input class="form" type="text" placeholder="automatico" name=""></td>
        </tr>
        
        <tr>
            <td>FECHA: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
            <td>DNI: </td><td><input class="form" type="text" placeholder="meta" name=""></td>
        </tr>
        
        <tr>
            <td>CUENTA:</td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
            <td>N° TRABAJO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
        </tr>
        
        <tr>
            <td>BANCO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
            <td>CUENTA: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
        </tr>
        
        <tr>
            <td>MODELO DE CELULAR: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
            <td>USUARIO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
        </tr>

        <tr>
            <td>CLAVE: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
            <td>EMPRESA: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
        </tr>

        <tr>
            <td>ID EQUIPOS: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
            <td>USUARIO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
        </tr>
    </table>
</div>
    
    `
}
if(elemento==304){
    nuevocuerpo=`
    <div class="div_formulario">
                <table  id="formulario" style="margin: 0 auto; ">
                    <h2 class="titulo_form" for="#">Agregar equipo</h2>

                    <tr>
                        <td>Asesora: </td>
                        <td>
                            <select name="selected">
                                    <option>Equipo101</option>
                                    <option>Equipo201</option>
                                    <option>Equipo301</option>
                                    <option>Equipo401</option>
                                    <option>Equipo501</option>
                                    <option>Equipo601</option>
                            </select>
                        </td>
                        <td>NOMBRES Y APELLIDOS: </td><td><input class="form" type="text" placeholder="automatico" name=""></td>
                    </tr>
                    
                    <tr>
                        <td>FECHA: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                        <td>DNI: </td><td><input class="form" type="text" placeholder="meta" name=""></td>
                    </tr>
                    
                    <tr>
                        <td>CUENTA:</td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                        <td>N° TRABAJO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                    </tr>
                    
                    <tr>
                        <td>BANCO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                        <td>CUENTA: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                    </tr>
                    
                    <tr>
                        <td>MODELO DE CELULAR: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                        <td>USUARIO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                    </tr>

                    <tr>
                        <td>CLAVE: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                        <td>EMPRESA: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                    </tr>

                    <tr>
                        <td>ID EQUIPOS: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                        <td>USUARIO: </td><td><input class="form" type="text" placeholder="nombres y apellidos" name=""></td>
                    </tr>
                </table>
            </div>    
    `
}
if(elemento==305){
    nuevocuerpo=`
    <div>
                    <h2 class="titulo_form" for="#">Resumen de equipo de ventas</h2>
                    <td>Seleccionar mes: </td>
                            <td>
                                <select name="selected">
                                        <option>Enero</option>
                                        <option>Febrero</option>
                                        <option>Marzo</option>
                                        <option>Abril</option>
                                        <option>Mayo</option>
                                        <option>Junio</option>
                                </select>
                    </td>

                    <td>Seleccionar semana: </td>
                            <td>
                                <select name="selected">
                                        <option>Semana 1</option>
                                        <option>Semana 2</option>
                                        <option>Semana 3</option>
                                        <option>Semana 4</option>
                                        <option>Semana 5</option>
                                        <option>Semana 6</option>
                                </select>
                    </td>
                </div>

                <div class="div_datos">
                    <table  id="table" style="margin: 0 auto; " border="1"> 
                    <thead>
                    <tr>
                        <td>#</td>
                        <td>SUPERVISOR:</td>
                        <td>RESPONSABLE:</td>
                        <td>N° CUENTA:</td>
                        <td>N° VENTAS:</td>
                        <td>COM VENTAS:</td>
                        <td>COM SUPERVISOR:</td>
                        <td>TOTAL N° VENTAS </td>
                        <td>TOTAL COM VENTAS</td>
                        <td>TOTAL COM SUPERVISOR </td>
                    </tr>
                    </thead>
    
                    <tbody class="form-tabla">
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                    <thead>
                        <tr>
                            <tr>
                                <td colspan="4" align="center">Total CODEPER:</td>
                                <td>4</td>
                                <td>S/1325.00</td>
                                <td>TOTAL N° VENTAS </td>
                            <td>TOTAL COM VENTAS</td>
                            <td>TOTAL COM SUPERVISOR </td>
                            <td>TOTAL COM SUPERVISOR </td>
                            </tr>
                            
                        </tr>
                    </thead>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>01</td>
                        <td>Mercedes</td>
                        <td>Luz Maria</td>
                        <td>365344230663467</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                        <td>4</td>
                        <td>120</td>
                        <td>20</td>
                    </tr>
                </tbody>
                <thead>
                    <tr>
                        <tr>
                            <td colspan="4" align="center">Total GIANELA:</td>
                            <td>4</td>
                            <td>S/1325.00</td>
                            <td>TOTAL N° VENTAS </td>
                        <td>TOTAL COM VENTAS</td>
                        <td>TOTAL COM SUPERVISOR </td>
                        <td>TOTAL COM SUPERVISOR </td>
                        </tr>
                        
                    </tr>
                </thead>
                <thead>
                    <tr>
                        <tr>
                            <td colspan="4" align="center">Costo total:</td>
                            <td>4</td>
                            <td>S/2650.00</td>
                            <td>TOTAL N° VENTAS </td>
                        <td>TOTAL COM VENTAS</td>
                        <td>TOTAL COM SUPERVISOR </td>
                        <td>TOTAL COM SUPERVISOR </td>
                        </tr>
                        
                    </tr>
                </thead>
                </table>
            </div>
    `
}

if(elemento==401){
    nuevocuerpo=`
    
    <div class="buscador">
                          
                    <input type="text" class="form-control" placeholder="Apellidos y Nombres" aria-label="Username" aria-describedby="basic-addon1">
                    <button type="submit" id="boton_busqueda">BUSCAR</button>
   
            </div>
            
                <div class="div_datos">
                    <table id="table" border="0" style="margin: 0 auto;">
                        <thead>
                            <tr class="clasificacion">
                                <th>Nº</th>
                                <th>CATEGORIA</th>
                                <th>TIPO DE SERVICIO</th>
                                <th>TITULAR</th>
                                <th>NUMERO DE SERVICIO</th>
                                <th>BANCO</th>
                                <th>Nº DE CUENTA</th>
                                <th>MONTO</th>
                                <th>FECHA</th>
                                <th>EMPRESA</th>
                            </tr>
                        </thead>
                        
                        
                        <tr class="filas_tabla">
                            <th>1.</th>
                            <td>Servicios</td>
                            <td>Alquiler-Jr.Huallayco 1048</td>
                            <td>Edgard Céspedes</td>
                            <td>292152900</td>
                            <td>BCP</td>
                            <td>18-172-174276</td>
                            <td>1,500</td>
                            <td>15 de cada mes</td>
                            <td>CODEPER</td>
                        </tr>
                        
                         
                        <tr class="filas_tabla_2">
                            <th>2.</th>
                            <td>Servicios</td>
                            <td>Impuestos-Sunat</td>
                            <td>CODEPER</td>
                            <td>632312454</td>
                            <td>BN</td>
                            <td>125-452-59373</td>
                            <td>1,504.10</td>
                            <td>3 de cada mes</td>
                            <td>CODEPER</td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>3.</th>
                            <td>Servicios</td>
                            <td>Luz-Electrocentro</td>
                            <td>Merari Polino</td>
                            <td>82428242</td>
                            <td>BN</td>
                            <td>34-603-584369</td>
                            <td>327.20</td>
                            <td>11 de cada mes</td>
                            <td>CODEPER</td>
                        </tr>
                         
                        <tr class="filas_tabla_2">
                            <th>4.</th>
                            <td>Servicios</td>
                            <td>Agua-SedaHuánuco</td>
                            <td>Brenda Melgarejo</td>
                            <td>84033450</td>
                            <td>BN</td>
                            <td>17-153-174545</td>
                            <td>30.50</td>
                            <td>4 de cada mes</td>
                            <td>CODEPER</td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>5.</th>
                            <td>Servicios</td>
                            <td>Internet-Claro</td>
                            <td>Maicven Jaimes</td>
                            <td>65032200</td>
                            <td>BBVA</td>
                            <td>11-152-23576</td>
                            <td>120.20</td>
                            <td>20 de cada mes</td>
                            <td>CODEPER</td>
                        </tr>
                         
                        <tr class="filas_tabla_2">
                            <th>6.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>7.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla_2">
                            <th>8.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>9.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla_2">
                            <th>10.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>11.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla_2">
                            <th>12.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>13.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla_2">
                            <th>14.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        <tr class="filas_tabla">
                            <th>15.</th>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                         
                        
                    </table>

                </div>
            
                
                
    
            </div>
            <div class="botones">

                

                <div id="boton_2">
                    <button type="submit" class="boton" onclick="cambiarcuerpo(402)">AGREGAR</button>
                </div>
                
            </div>

    `
}

if(elemento==402){
    nuevocuerpo=`
    
    <div class="div_formulario">
                <table  id="formulario" style="margin: 0 auto; ">
                    <h2 class="titulo_form" for="#">AGREGAR NUEVO SERVICIO</h2>
                    
    
                    <tr>
                        <td>Nº: </td><td><input type="text" placeholder="Automático" name=""></td>  <td>Numero de cuenta:</td><td><input type="text" placeholder="Numero de cuenta" name=""></td>
                    </tr>
                    <tr>
                        <td>Categoria: </td><td><input type="text" placeholder="Automático" name=""></td>  <td>Fecha a pagar</td><td><input type="text" placeholder="# de cada mes" name=""></td>
                    </tr>
                    <tr>
                        <td>Tipo de servicio: </td><td><input type="text" placeholder="Tipo de servicio" name=""></td>  <td>Monto</td><td><input type="text" placeholder="S/" name=""></td>
                    </tr>
                    <tr>
                        <td>Títular: </td><td><input type="text" placeholder="Titular" name=""></td>  <td>Empresa</td><td><input type="text" placeholder="CODEPER" name=""></td>
                    </tr>
                    <tr>
                        <td>Numero de servicio: </td><td><input type="text" placeholder="Numero de servicio" name=""></td>  <td>Fecha de ingreso: </td><td><input type="text"  name="" placeholder="Automatico"></td>
                    </tr>
                    <tr>
                        <td>Banco: </td>
                        <td>
                            <select name="selected">
                                    <option>BCP</option>
                                    <option>BN</option>
                                    <option>BBVA</option>
                                    <option>ScotiaBank</option>
                            </select>
                        </td>

                        <td><button type="submit" >GUARDAR</button></td>
                        <td><button type="submit" >LIMPIAR</button></td>
                    </tr>

                    


                    
                    
                </table>

            </div>
                <div class="botones">

                    <div id="boton_1">
                        <button type="submit" class="boton" onclick="cambiarcuerpo(401)">VOLVER</button>
                    
                    </div>
                    
                    
                </div>
    
    `

}
if(elemento==501){
    nuevocuerpo=`
    <table  id="formulario" style="margin: 0 auto; ">
                        <h2 class="titulo_form" for="#">FORMULARIO DE COMPRAS</h2>
                        
        
                        <tr>
                            <td>Nº: </td><td><input type="text" placeholder="" name=""></td>  <td>TELEFONO PERSONAL:</td><td><input type="text" placeholder="Numero de cuenta" name=""></td>
                        </tr>
                        <tr>
                            <td>NOMBRES Y APELLIDO: </td><td><input type="text" placeholder="" name=""></td>  <td>TELEFONO DE TRABAJO</td><td><input type="text" placeholder="# de cada mes" name=""></td>
                        </tr>
                        <tr>
                            <td>SUPERVISOR: </td><td><input type="text" placeholder="" name=""></td>  <td>BANCO</td> <td> <select name="selected"><option>BCP</option>
                                <option>BN</option>
                                <option>BBVA</option>
                                <option>ScotiaBank</option></select> </td>
                        </tr>
                        <tr>
                            <td>DNI: </td><td><input type="text" placeholder="" name=""></td> 
                        </tr>
                        <tr>
                            <td> Fecha de nacimiento: </td><td><input type="date">
                        </tr> }
                        <table>
                        <tr>
                            <td> <center> <button class="boton">AGREGAR</button></center></td>
                            <td><button class="boton">LIMPIAR</button></td>
                        </tr>
                    </table>
                    </table>
    `
}

if(elemento==502){
    nuevocuerpo=`
    <div class="div_formulario">
    <div>
    <h2 class="titulo_form" for="#">Resumen de equipo de ventas</h2>
    <td>Seleccionar equipo: </td>
            <td>
                <select name="selected">
                        <option>Equipo101</option>
                        <option>Equipo201</option>
                        <option>Equipo301</option>
                        <option>Equipo401</option>
                        <option>Equipo501</option>
                        <option>Equipo601</option>
                </select>
            </td>
</div>
                    
        
                    <td>&nbsp;</td>
                    <table style="margin: 0 auto;" border="1">
                        
                        <thead>
                        <tr>
                            <td>N°:</td>
                            <td>NOMBRES Y APELLIDOS:</td>
                            <td>SUPERVISOR:</td>
                            <td>DNI:</td>
                            <td>FECHA DE NACIMIENTO:</td>
                            <td>TELEFONO PERSONAL:</td>
                            <td>TELEFONO DE TRABAJO:</td>
                            <td>BANCO:</td>
                        </tr>
                        </thead>
        
                        <tbody>
                        <tr>
                            <td>001</td>
                            <td>Makanaki Quispe Condorcanqui</td>
                            <td>Mercedes</td>
                            <td>76203016</td>
                            <td>20/12/2000</td>
                            <td>999999999</td>
                            <td>999999999</td>
                            <td>SCOTIABANK</td>
                            
                        </tr>
                        <tbody>
                            <tr>
                                <td>001</td>
                                <td>Makanaki Quispe Condorcanqui</td>
                                <td>Mercedes</td>
                                <td>76203016</td>
                                <td>20/12/2000</td>
                                <td>999999999</td>
                                <td>999999999</td>
                                <td>SCOTIABANK</td>
                            </tr>
                            <tbody>
                                <tr>
                                    <td>001</td>
                                    <td>Makanaki Quispe Condorcanqui</td>
                                    <td>Mercedes</td>
                                    <td>76203016</td>
                                    <td>20/12/2000</td>
                                    <td>999999999</td>
                                    <td>999999999</td>
                                    <td>SCOTIABANK</td>
                                </tr>
                                <tbody>
                                    <tr>
                                        <td>001</td>
                                        <td>Makanaki Quispe Condorcanqui</td>
                                        <td>Mercedes</td>
                                        <td>76203016</td>
                                        <td>20/12/2000</td>
                                        <td>999999999</td>
                                        <td>999999999</td>
                                        <td>SCOTIABANK</td>
                                    </tr>
                                    <tbody>
                                        <tr>
                                            <td>001</td>
                                            <td>Makanaki Quispe Condorcanqui</td>
                                            <td>Mercedes</td>
                                            <td>76203016</td>
                                            <td>20/12/2000</td>
                                            <td>999999999</td>
                                            <td>999999999</td>
                                            <td>SCOTIABANK</td>
                                        </tr>
        
                       
                        
                    </tbody>
                    </table>
        
        
                    <table>
                        <tr>
                            <td> <center> <button class="boton">AGREGAR</button></center></td>
                            <td><button class="boton">LIMPIAR</button></td>
                        </tr>
                    </table>
                    
                </div>
                
    `
}

cuepoantes.innerHTML=nuevocuerpo;
}