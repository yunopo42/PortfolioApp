"""Girişteki anlam haritasının verisini üretir (src/data/latent.json).

Kayıtlar ve sorular multilingual-e5-large ile vektöre çevrilir, t-SNE ile iki boyuta
indirilir ve okunabilsin diye yayılır. Skorlar ham kosinüs benzerliğidir.

Çalıştırma: python scripts/anlam-haritasi.py src/data/latent.json
Gerekenler: sentence-transformers, scikit-learn, CUDA destekli torch
"""
import json
import sys

import numpy as np
import torch
from sentence_transformers import SentenceTransformer
from sklearn.manifold import TSNE
out=sys.argv[1]
I=[]
def a(id,label,kind,text,href=None,icon=None,flag=None): I.append(dict(id=id,label=label,kind=kind,text=text,href=href,icon=icon,flag=flag))
P="project";S="skill";T="travel"
a("ambarci","Ambarcı",P,"Ambarcı: yapay zekâ asistanlı stok takip sistemi. Claude API ile araç çağıran yapay zekâ ajanı; stok işlemi önerir, irsaliye okur, sesli komut alır.","#yapay-zeka","claude")
a("bilge","Bilge modeli testi",P,"TÜBİTAK Bilge embedding dil modelinin bağımsız Türkçe değerlendirmesi. Dil modellerini anlamsal benzerlik, arama ve sınıflandırmada karşılaştırdım.","#yapay-zeka","huggingface")
a("sat2soil","Sat2Soil",P,"Sat2Soil: çiftçiler için NASA uydu ve iklim verisiyle ürün rotasyonu ve sulama karar destek sistemi. NASA Space Apps hackathon projesi, tarım.","#projeler","fastapi")
a("pasaportik","Pasaportik",P,"Pasaportik: gezilen ülke ve şehirleri damgaya dönüştüren Android mobil uygulaması, dijital gezi pasaportu.","#projeler","android")
a("vakit","Temkinli Vakit",P,"Temkinli Vakit: Google Play'de yayında olan namaz vakitleri mobil uygulaması. Ezan bildirimi ve kıble pusulası.","#projeler","googleplay")
a("flowdesk","FlowDesk",P,"FlowDesk: ekip, görev ve staj takip platformu. Flask ile web uygulaması, TSE stajında geliştirildi.","#projeler","flask")
a("sera","Otonom Sera 365",P,"Otonom Sera 365: yapay zekâ destekli akıllı sera. ESP32 sensörleri, MQTT ve kamera görüntüsünden bitki hastalığı tespiti.","#projeler","espressif")
a("erasmushub","ErasmusHub",P,"ErasmusHub: Erasmus öğrencileri için vize, bütçe ve takvim yönetimi web uygulaması.","#projeler","nextdotjs")
a("finance","Finance Terminal",P,"Ultimate Finance Terminal: altın ve döviz fiyatlarını takip eden masaüstü finans uygulaması.","#projeler","python")
a("vardiya","Vardiya Takip",P,"Vardiya ve personel takip uygulaması: işyerinde izin, mola ve giriş çıkış yönetimi.","#projeler")
a("robotaksi","Robotaksi",P,"Teknofest Robotaksi: otonom araç için görüntü işlemeyle gerçek zamanlı şerit tespiti.","#projeler","opencv")
a("lal","LÂL Kolye",P,"LÂL: tarayıcıda çalışan 3D mücevher e-ticaret sitesi tasarımı, pırlanta shader.","#tasarimlar","threedotjs")
a("akinti","İki Akıntı",P,"İki Akıntı: İstanbul Boğazı akıntılarını anlatan etkileşimli site tasarımı.","#tasarimlar")
a("silikon","Silikon Atölyesi",P,"Silikon Atölyesi: bilgisayar donanımını 3D anlatan etkileşimli site tasarımı.","#tasarimlar","webgl")
for id,l,t,ic in [("python","Python","Python programlama dili","python"),("ts","TypeScript","TypeScript programlama dili","typescript"),("kotlin","Kotlin","Kotlin ile Android geliştirme","kotlin"),("sql","SQL","SQL veritabanı sorgu dili",None),("nest","NestJS","NestJS backend sunucu framework","nestjs"),("node","Node.js","Node.js backend sunucu","nodedotjs"),("pg","PostgreSQL","PostgreSQL ilişkisel veritabanı","postgresql"),("supabase","Supabase","Supabase bulut veritabanı","supabase"),("sqlite","SQLite","SQLite yerel veritabanı","sqlite"),("rn","React Native","React Native ile mobil uygulama","react"),("compose","Jetpack Compose","Jetpack Compose Android arayüzü","jetpackcompose"),("next","Next.js","Next.js web framework","nextdotjs"),("tailwind","Tailwind CSS","Tailwind CSS web arayüz stili","tailwindcss"),("tf","TensorFlow","TensorFlow ile derin öğrenme","tensorflow"),("sk","Scikit-learn","Scikit-learn makine öğrenmesi, Random Forest","scikitlearn"),("cv","OpenCV","OpenCV ile görüntü işleme","opencv"),("llm","LLM entegrasyonu","Büyük dil modeli LLM entegrasyonu, üretken yapay zekâ","claude"),("esp","ESP32","ESP32 mikrodenetleyici, IoT donanım","espressif"),("mqtt","MQTT","MQTT IoT mesajlaşma protokolü","mqtt"),("docker","Docker","Docker konteyner","docker"),("git","Git","Git sürüm kontrolü","git")]: a(id,l,S,t,"#yetkinlikler",ic)
a("tse","TSE stajı",P,"Türk Standartları Enstitüsü (TSE) Ankara'da yazılım mühendisliği stajı yaptı.","#hakkimda")
a("atiker","Atiker stajı",P,"Atiker Yazılım Konya'da yazılım mühendisliği stajı yaptı, stok ve lojistik uygulaması.","#hakkimda")
a("lublin","Lublin, Erasmus+",T,"Polonya Lublin Teknik Üniversitesi'nde Erasmus değişim öğrencisi olarak okudu.","#hakkimda",flag="pl")
a("insta","Bir Deli Gezgin",T,"Instagram ve YouTube'da gezi videoları paylaşan içerik üreticisi, Bir Deli Gezgin.","#gezi","instagram")
a("drone","Drone pilotu",T,"İHA-1 drone pilotu sertifikası, havadan çekim.","#hakkimda")
a("iller","Türkiye'de 41 il",T,"Türkiye'de 41 il gezdi.","#gezi",flag="tr")
a("avrupa","Avrupa'da 23 şehir",T,"Avrupa gezisi: Avrupa'da 16 ülke ve 23 şehir gezdi.","#gezi",flag="eu")
for c,k,f in [("Üsküp","Makedonya","mk"),("Belgrad","Sırbistan","rs"),("Budapeşte","Macaristan","hu"),("Prag","Çekya","cz"),("Varşova","Polonya","pl"),("Berlin","Almanya","de"),("Amsterdam","Hollanda","nl"),("Paris","Fransa","fr"),("Roma","İtalya","it"),("Viyana","Avusturya","at"),("Bükreş","Romanya","ro"),("Sofya","Bulgaristan","bg")]: a(f,c,T,f"{k} gezisi, {c} şehrini gezdi.","#gezi",flag=f)
Q=["Yapay zekâ ajanı geliştirdi mi?","Google Play'de uygulaması var mı?","Hangi dil modellerini test etti?","Çiftçiler için ne yaptı?","Görüntü işleme biliyor mu?","Hangi veritabanlarını kullanıyor?","Nerede staj yaptı?","Avrupa'da nereleri gezdi?"]
m=SentenceTransformer("intfloat/multilingual-e5-large",device="cuda",model_kwargs={"torch_dtype":torch.float16},local_files_only=True)
E=m.encode(["passage: "+i["text"] for i in I],normalize_embeddings=True);q=m.encode(["query: "+x for x in Q],normalize_embeddings=True)
E=E.astype("float64");q=q.astype("float64")
C=E-E.mean(0);C/=np.linalg.norm(C,axis=1,keepdims=True)
best=min((TSNE(2,perplexity=9,metric="cosine",init="pca",random_state=s,max_iter=2000).fit(C) for s in range(6)),key=lambda t:t.kl_divergence_)
Y=best.embedding_;Y=(Y-Y.min(0))/(Y.max(0)-Y.min(0))
# Boş alanı doldurmak için konumları sıralarıyla harmanla, sonra çakışan karoları
# birbirinden uzaklaştır (harita 5:4, karo genişliğin ~%7'si). Komşuluklar korunur.
rank=Y.argsort(0).argsort(0)/(len(Y)-1)
Y=(0.35*Y+0.65*rank)*[0.88,0.68]+[0.06,0.06]
D=0.104
for _ in range(2000):
    d=Y[:,None]-Y[None];n=np.linalg.norm(d,axis=2)+1e-9;np.fill_diagonal(n,9)
    push=np.clip(D-n,0,None)[...,None]*d/n[...,None]
    Y=np.clip(Y+push.sum(1)*0.25,[0.05,0.05],[0.95,0.745])
Y=Y/[1,0.8]
R=q@E.T
pts=[{**{k:v for k,v in i.items() if k!="text" and v},"x":round(float(y[0]),4),"y":round(float(y[1]),4)} for i,y in zip(I,Y)]
qs=[]
for x,r in zip(Q,R):
    o=np.argsort(-r)[:3];qs.append({"q":x,"hits":[[I[j]["id"],round(float(r[j]),3)] for j in o]});print(x,[(I[j]["label"],round(float(r[j]),3)) for j in o])
print(m.tokenizer.tokenize('Dil modellerini çalışan ürünlere dönüştürüyorum.'))
json.dump({"model":"multilingual-e5-large","dim":int(E.shape[1]),"points":pts,"queries":qs},open(out,"w",encoding="utf8"),ensure_ascii=False,indent=1)
