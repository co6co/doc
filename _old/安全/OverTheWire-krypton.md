
---
layout: post
title: kypton 古典加密
subtitle: OverTheWire kypton 关卡
date: 2026-12-30 10:49:47
categories: [安全]
description: OverTheWire kypton 关卡常用命令 。
keywords: OverTheWire,kypton,web
tags: [解密]
---

# 0. base64
获得提示 所有用户名和密码都存在 `/krypton/`
用户名：krypton1

```
S1JZUFRPTklTR1JFQVQ=
==>
KRYPTONISGREAT
```

# 1. ROT13
```
cat krypton2  | tr 'A-Z' 'N-ZA-M'
LEVEL TWO PASSWORD ROTTEN 
```
# 2. POT12
```
cat /krypton/krypton2/krypton3 |tr  'M-ZA-L' 'A-Z'
CAESARISEASY

```

# 3. 词频分析
HINT 1 2 的提示
标准英文语料（最常被引用的一套，来自 Cornell / Alice in Wonderland 统计）前四名确实是
E (~12.0%)> T (~9.1%) >A (~8.2%) >O (~7.5%)
```
cat found1 found2 found3 | tr -cd 'A-Z' | fold -w1 | sort | uniq -c | sort -nr
    456 S   ==>E
    340 Q   ==>T
    301 J	==>A 
    257 U	==>O
    246 B
    240 N
    227 G
    227 C
    210 D
    132 Z
    130 V
    129 W
     86 M 
	 ...




```
- cat found1 found2 found3  拼接三份密文，样本更大更准
- tr -cd 'A-Z' #删掉所有非大写字母（空格、标点、换行全清掉）
- fold -w1  #每个字符占一行
- sort #排序，让相同字母挨在一起
- uniq -c #去重并在前面标出现次数
- sort -nr #按次数从大到小排

通过常用单词逐步确认对应


 cat krypton4 | tr -cd 'A-Z' | tr 'QAZWSXEDCRFVTGBYHNUJMIKOLP' 'a-z'
welldonethelevelfourpasswordisbrute  
BRUTE

# 4. 多字母密码
频次分析 + 按位寻找
密钥长度6, 第一位下手 1，7，13，18 ...

频次统计
```
cat found1 | tr -cd "A-Z" | fold -w6 | cut -c1 | tr -d '\n' |fold -w1 | sort |uniq -c |sort -hr
     37 J
     24 S
     22 Y
     20 T
     18 F
     17 W
     16 M
     14 I
     12 N
     11 K
      9 X
....
cat found1 | tr -cd "A-Z" | fold -w6 | cut -c6 | tr -d '\n' |fold -w1 | sort |uniq -c |sort -hr


1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26
A B C D E F G H I  J  K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z


密钥：
E Q D J D X

E+ 5  =J
E+ 17 =V
E+ 4  =I
E+ 10 =O
E+ 4  =I
E+ 24 =C

 CLEARTEXT  明文
+EQDJDXEQD  密钥
 HCIKVRJOX  密文

```

# 5. 多字母密码 密钥长度未知
维吉尼亚的命门就是密钥长度 L。一旦知道 L，就能把密文按 L 列拆开，每列退化成凯撒，频率分析即可。所以问题变成：L 是多少？
像 THE、AND、ING 这种片段会反复出现。如果同样的明文段恰好被密钥的同一位置加密，就会产生相同的密文串，而且它们之间的距离往往是 L 的倍数

对"假设的长度 L"把密文分成 L 列，分别算每列的重合指数（Index of Coincidence）：

如果 L 猜对了 → 每列都是"单一凯撒" → 字母分布接近英文 → IC 偏高（≈0.065）；
如果 L 猜错了 → 每列混了多套移位 → 分布被抹平 → IC 偏低（≈0.038，像随机）。

所以：把所有候选 L 的"平均 IC"算一遍，谁明显跳高，谁就是真实密钥长度。




```
// t.py
def ic(s):
    from collections import Counter
    n = len(s)
    if n < 2: return 0
    c = Counter(s)
    return sum(v*(v-1) for v in c.values()) / (n*(n-1))

filePath=input("输入文件名[去除空格]:")
ct = open(filePath).read().strip()

for L in range(3, 13):                 # 试 3~12
    cols = [ct[i::L] for i in range(L)]
    avg = sum(ic(col) for col in cols) / L
    print(L, round(avg, 4))



krypton5@krypton:/tmp/tmp.NEdnQza4Zy$ python3 t.py 
输入文件名[去除空格]:f1.txt
3 0.0515
4 0.0419
5 0.0418
6 0.0518
7 0.0424
8 0.0423
9 0.07
10 0.0418
11 0.0416
12 0.0523
krypton5@krypton:/tmp/tmp.NEdnQza4Zy$ python3 t.py 
输入文件名[去除空格]:f2.txt
3 0.0488
4 0.0406
5 0.0405
6 0.0484
7 0.0404
8 0.0401
9 0.0653
10 0.041
11 0.0403
12 0.0483
krypton5@krypton:/tmp/tmp.NEdnQza4Zy$ python3 t.py 
输入文件名[去除空格]:f3.txt
3 0.0488
4 0.0406
5 0.0407
6 0.0492
7 0.0402
8 0.0406
9 0.0625
10 0.0409
11 0.0408
12 0.0495


发现 L=9​ 时 IC 明显跳高（0.06 左右），其余长度都偏低——密钥长度 = 9
找出密钥：
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26
A B C D E F G H I  J  K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z

cat f1.txt | fold -w9 | cut -c1 | sort | uniq -c | sort -hr
     20 B
     17 O
     17 C
     12 X
     12 R
     12 D
     11 K
      9 S
 
cat f1.txt | fold -w9 | cut -c2 | sort | uniq -c | sort -hr
     26 I
     18 S
cat f1.txt | fold -w9 | cut -c3 | sort | uniq -c | sort -hr
     28 C
 cat f1.txt | fold -w9 | cut -c4 | sort | uniq -c | sort -hr
     23 P
cat f1.txt | fold -w9 | cut -c5 | sort | uniq -c | sort -hr
     27 I
    ....
	 20 R     -----6
	 19 G	  -----7
	 26 X	 ------8
	 27 L	 ------9
	 
	 



密钥：
W D X K D M B S G
J						  #J才是正确的密钥

E+ 23 =B        E+10=O    #概率最高的B就不正确，正确的是O
E+ 4 =I 
E+ 24  =C
E+ 11 =P
E+ 4  =I
E+ 13 =R
E+ 2 =G
E+ 19 =X
E+ 7 =L

可以再用 f2 和 f3 在推一遍验证 ...

1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26
A B C D E F G H I  J  K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z
 R A N D O M   明文
+J D X K D M B S G  密钥
 B E L O S Z  密文


RANDOM


是否应该先对统计进行
cat f1.txt  
     20 B
     17 O
     17 C
     12 X
     12 R
     12 D
     11 K
cat f2.txt
     24 O
     22 Y
     21 K
     18 D
     12 S
cat f3.txt
     24 C
     22 O
     19 K
     18 D
     16 Y
     14 R
     13 

 awk '{ count[$2] += $1 } END { for (c in count) print count[c], c }'  t.txt
63 O  ---- 这个密文就是正确的
51 K
49 C
48 D
46 Y
39 B
35 R
34 S
30 X
18 V
17 P
17 N
13 Q
13 M
10 W
10 G
10 E
9 L
9 F
6 Z
6 I
3 U
3 A
 
 
 
 
 RANDOM
```


# 6. 

密钥来自一个 8-bit LFSR（线性反馈移位寄存器）。8 位 LFSR 的状态最多 \(2^8-1=255\) 个就循环，所以"随机"其实是周期性重复的
换句话说，它退化成了一个重复密钥的 Vigenère/流密码
```
在临时文件夹创建目录
mktemp
tmp.KPiho9yvRL
# 当前账号没有读密钥的权限
# 创建 ln
cd  tmp.KPiho9yvRL
ln -s /krypton/krypton6/keyfile.dat
chomod +x . # 当前目录加上 x 权限保证 /krypton/krypton6/encrypt6 # krypton7 有权限执行权限
# 加密 40～256 个 A，密文直接暴露密钥流，并看出循环周期是 30​ 字符
echo "....">> plain # 'A'*300

EICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRNEICTDGYIYZKTHNSIRFXYCPFUEOCKRN
EICTDGYIYZKTHNSIRFXYCPFUEOCKRN

----------------------------------如果使用其他字符 比如B *300 需要增加计算---------------------------------------------------------------------
#  使用echo "....">> plain # 'B'*300
FJDUEHZJZALUIOTJSGYZDQGVFPDLSOFJDUEHZJZALUIOTJSGYZDQGVFPDLSOFJDUEHZJZALUIOTJSGYZDQGVFPDLSOFJDUEHZJZA
stream_b = 'FJDUEHZJZALUIOTJSGYZDQGVFPDLSO'   
key = ''.join(chr(ord('A') + (ord(s)-ord('B')) % 26) for s in stream_b)
# 还原出的 key 还是 EICTDGYIYZKTHNSIRFXYCPFUEOCKRN
--------------------------------------------------------------------------------------------------------

P = C − K (mod 26)
PNUKLYLWRQKGKBE  # 密文 C
EICTDGYIYZKTHNSIRFXYCPFUEOCKRN # 密钥 K

key = 'EICTDGYIYZKTHNSIRFXYCPFUEOCKRN'
ct  = 'PNUKLYLWRQKGKBE'
pt  = ''
for c, k in zip(ct, key):
    pt += chr(ord('A') + (ord(c) - ord(k)) % 26)
print(pt)


 
LFSRISNOTRANDOM
```
 
# 7. 完成
Congratulations on beating Krypton!
