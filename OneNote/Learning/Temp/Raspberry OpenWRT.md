Get the image from OpenWRT website for your Raspberry model
 
Run installer and write to the SD card
 
Connect the PC with lan cable to the raspberry with the image in the SD card  
Go network  
Set IPv4 properties  
Setup  
IP 192.168.1.10  
Subnet mask 255.255.255.0  
DNS: 192.168.1.1
 
Go CMD  
Type ssh root@192.168.1.1
 
Yes
 
Type Passwrd  
Change root password
 
Go copy  
Cp Wireless.bk  
Cp Network.bk  
Cp Firewall.bk
 
VI network  
Change the ip address  
I for insert
   

Change the static ip  
From 192.168.1.1 to 10.71.71.1
 
Config interface 'wwan'  
Option proto 'dhcp'  
Option peerdns '0'  
Option dns '1.1.1.1 8.8.8.8'
 
Config interface 'vpnclient'  
Option ifname 'tun0'  
Option proto 'none'
 
==Esc\>:\>w\>q==
   

//  
VI firewall
 
Change Dns reject --\> ACCEPT  
Esc\>:\>w\>q
 
Type 'Reboot' rapberry
 
///
 
Back to network center, change the static ipv4 back to automatically  
Use cmd and type ipconfig, confirm it get ip address
    
//  
Ssh root@10.71.71.1
 
VI etc/config/wireless
 
Config wifi-device 'raidio0'  
Option disabled from 1 to 0  
Change channel change to 7  
Htmode from vht80 to ht20
   

Go to web browser  
Type 10.71.71.1
 
Go wireless Scan and join the local network
 
Confirm the status in Overview
 
Back to CMD  
Opkg Update  
Failed message  
Reboot  
retype Opkg update
 
opkg install kmod-rt2800-lib kmod-rt2800-usb kmod-rt2x00-lib kmod-rt2x00-usb kmod-usb-core kmod-usb-uhci kmod-usb-ohci kmod-usb2 usbutils openvpn-openssl luci-app-openvpn nano
   

Lsusb to list the usb adapter
 
Bring the usb alive  
Ifconfig wlan1 up  
Ifconfig to see interfaces

Film.gala
 
[my SUPER secure Raspberry Pi Router (wifi VPN travel router)](https://www.youtube.com/watch?v=jlHWnKVpygw)
 ![Embedded YouTube video](https://www.youtube.com/embed/jlHWnKVpygw?feature=oembed&autoplay=true)