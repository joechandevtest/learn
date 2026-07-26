[Samba as a file server | Ubuntu](https://ubuntu.com/server/docs/samba-as-a-file-server)  
[https://www.samba.org/samba/docs/old/Samba3-HOWTO/](https://www.samba.org/samba/docs/old/Samba3-HOWTO/)
 
sudo apt install samba  
Vi /etc/samba/smb.conf  
[share]  
comment = Ubuntu File Server Share  
path = /srv/samba/share  
browsable = yes  
guest ok = yes  
read only = no  
create mask = 0755
 
sudo mkdir -p /srv/samba/share  
sudo chown nobody:nogroup /srv/samba/share/
   

sudo systemctl restart smbd.service nmbd.service
 
Set the directory permission after setup  
Sudo Chmod 777 share
    
**Access from Linux command line/ Windows**  
Example 1  
[How to Install Samba in Ubuntu {+Configuring and Connecting} (phoenixnap.com)](https://phoenixnap.com/kb/ubuntu-samba)
 
Example 2  
[How To Easily Map A Network Drive On Ubuntu (GUI & commands) – RaspberryTips](https://raspberrytips.com/map-network-drive-on-ubuntu/)
 
Example 3  
==First, unless already installed, install== ==cifs-utils== ==as follows:==  
sudo apt-get install cifs-utils￼  
==Then, choose a path where to place a file containing the credentials to access your shared folder. Let's say== ==/home/.smbcredentials====, as an instance.==  
==So, open that file and write your credentials as follows:==  
username=yourUsername￼password=yourPassword￼  
==Also, decide where to mount your shared folder. Let's say== ==/myfolder====, as an instance (make sure this folder exists otherwise, create it with 'mkdir').==  
==Now, assuming you want your network folder to be accessible as soon as your Linux system is started, edit the== ==/etc/fstab== ==file. You can use== ==nano== ==as follows:==  
sudo nano /etc/fstab￼  
==Then, you should be able to see something already written to that file. Therefore, just append one line to the bottom:==  
//yourHostNameOrIpAddress/path/to/your/shared/folder /your/mount/point cifs guest,iocharset=utf8,file_mode=0777,dir_mode=0777,credentials=/path/to/the/credentials/file￼  
==That's all, reboot your Linux system by typing== ==reboot -f== ==and your network drive will be mounted.==  
==As an alternative to rebooting, running== ==/etc/fstab== ==as superuser should work:==  
sudo /etc/fstab
 \> From \<[https://askubuntu.com/questions/1142623/how-to-mount-samba-drive-in-linux-using-command-line](https://askubuntu.com/questions/1142623/how-to-mount-samba-drive-in-linux-using-command-line)\>