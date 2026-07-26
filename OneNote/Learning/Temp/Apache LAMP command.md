==This will depend on which version of Ubuntu you are using.==  
==For Ubuntu 15.04 or newer, you can run use following commands to start, stop, or restart your Apache service:==  
==systemctlstartapache2====.service====systemctlstopapache2====.service====systemctlrestartapache2====.service==  
==To check the current status of Apache, you can run:==  
==systemctlstatusapache2====.service==  
==For older versions of Ubuntu, you can use the these commands for the same results:==  
==sudo service apache2== ==start====sudo service apache2== ==stop====sudo service apache2 restart====￼==  
==You can check the status of Apache on older Ubuntu distributions using:==  
==sudo====service apache2 status==
 \> From \<[https://www.linode.com/community/questions/321/how-do-i-restart-apache](https://www.linode.com/community/questions/321/how-do-i-restart-apache)\>      \> From \<[https://www.apachefriends.org/faq_linux.html](https://www.apachefriends.org/faq_linux.html)\>      
To access MySQL in XAMPP on your Linode server, you don’t need to be in a specific directory. You can run the MySQL command from any location in your terminal. Here’s how:

12. Open your terminal.
13. [Type the following command1](https://devicetests.com/access-mysql-xampp-terminal):￼/opt/lampp/bin/mysql -u root -p￼￼[Replace root with your MySQL username and enter your password when prompted1](https://devicetests.com/access-mysql-xampp-terminal). \> From \<[https://edgeservices.bing.com/edgesvc/chat?udsframed=1&form=SHORUN&clientscopes=chat,noheader,channelstable,&shellsig=94c902068087895bb2ef7a7be83feba69a67dc8c&setlang=en-US&lightschemeovr=1](https://edgeservices.bing.com/edgesvc/chat?udsframed=1&form=SHORUN&clientscopes=chat,noheader,channelstable,&shellsig=94c902068087895bb2ef7a7be83feba69a67dc8c&setlang=en-US&lightschemeovr=1)\>     
 \> From \<[https://www.linode.com/community/questions/321/how-do-i-restart-apache](https://www.linode.com/community/questions/321/how-do-i-restart-apache)\>     

**How do I start XAMPP?**  
To start XAMPP simply call this command:  
`sudo /opt/lampp/lampp start`  
You should now see something like this on your screen:  

```
Starting XAMPP 1.8.2...
LAMPP: Starting Apache...
LAMPP: Starting MySQL...
LAMPP started.
```
 
`Ready. Apache and MySQL are running.`  
If you get any error messages visit [our community pages](https://www.apachefriends.org/community.html) for help.  
Also, note that there is a graphical tool that you can use to manage your servers easily. You can start this tool with the following commands:  

```
cd /opt/lampp
sudo ./manager-linux.run (or manager-linux-x64.run)
```
 \> From \<[https://www.apachefriends.org/faq_linux.html](https://www.apachefriends.org/faq_linux.html)\>        
\> From \<[https://edgeservices.bing.com/edgesvc/chat?udsframed=1&form=SHORUN&clientscopes=chat,noheader,channelstable,&shellsig=94c902068087895bb2ef7a7be83feba69a67dc8c&setlang=en-US&lightschemeovr=1](https://edgeservices.bing.com/edgesvc/chat?udsframed=1&form=SHORUN&clientscopes=chat,noheader,channelstable,&shellsig=94c902068087895bb2ef7a7be83feba69a67dc8c&setlang=en-US&lightschemeovr=1)\>