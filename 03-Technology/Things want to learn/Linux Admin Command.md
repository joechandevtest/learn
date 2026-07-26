Create user | sudo useradd student
Set the Samba password for the using | sudo smbpasswd -a student

Add user to user group | sudo usermod -a -G <groupname> <username>

List locally stored user | less /etc/passwd
list of users from the system | cat /etc/passwd

Determine the File System Type 
[7 Ways to Determine the File System Type in Linux (Ext2, Ext3 or Ext4) (tecmint.com)](https://www.tecmint.com/find-linux-filesystem-type/)

df
fsck
lsblk