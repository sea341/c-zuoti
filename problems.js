// C 语言练习题库（12 章递进体系，共 120 题）
// 数据结构：id / chapter（章节）/ level（1基础 2进阶 3挑战）/ title / desc / inputDesc / outputDesc / samples / tests / answer
// tests 里的 in 是标准输入，out 是期望输出；文件题用 files 准备输入文件、checkFiles 校验输出文件
const problems = [
  {
    "id": "c1-01",
    "chapter": "第1章 顺序结构与基本 I/O",
    "level": 1,
    "title": "Hello World",
    "desc": "输出一行：Hello World!",
    "inputDesc": "无输入",
    "outputDesc": "Hello World!",
    "samples": [
      {
        "in": "",
        "out": "Hello World!\n"
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "Hello World!\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Hello World!\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c1-02",
    "chapter": "第1章 顺序结构与基本 I/O",
    "level": 1,
    "title": "两数之和",
    "desc": "读入两个整数，输出它们的和。",
    "inputDesc": "一行两个整数 a 和 b（-1000 ≤ a,b ≤ 1000）",
    "outputDesc": "一个整数，表示 a+b",
    "samples": [
      {
        "in": "3 5\n",
        "out": "8\n"
      },
      {
        "in": "-2 7\n",
        "out": "5\n"
      }
    ],
    "tests": [
      {
        "in": "3 5\n",
        "out": "8\n"
      },
      {
        "in": "-2 7\n",
        "out": "5\n"
      },
      {
        "in": "100 200\n",
        "out": "300\n"
      },
      {
        "in": "0 0\n",
        "out": "0\n"
      },
      {
        "in": "-1000 1000\n",
        "out": "0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", a + b);\n    return 0;\n}\n"
  },
  {
    "id": "c1-03",
    "chapter": "第1章 顺序结构与基本 I/O",
    "level": 1,
    "title": "圆的面积",
    "desc": "读入半径 r（浮点数），输出圆的面积，保留两位小数。π 取 3.14159。",
    "inputDesc": "一个浮点数 r（0 < r ≤ 100）",
    "outputDesc": "面积，保留两位小数",
    "samples": [
      {
        "in": "2\n",
        "out": "12.57\n"
      },
      {
        "in": "1\n",
        "out": "3.14\n"
      }
    ],
    "tests": [
      {
        "in": "2\n",
        "out": "12.57\n"
      },
      {
        "in": "1\n",
        "out": "3.14\n"
      },
      {
        "in": "10\n",
        "out": "314.16\n"
      },
      {
        "in": "100\n",
        "out": "31415.90\n"
      },
      {
        "in": "0.5\n",
        "out": "0.79\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    double r;\n    scanf(\"%lf\", &r);\n    printf(\"%.2f\\n\", 3.14159 * r * r);\n    return 0;\n}\n"
  },
  {
    "id": "c1-04",
    "chapter": "第1章 顺序结构与基本 I/O",
    "level": 1,
    "title": "秒数换算",
    "desc": "读入一个秒数，换算成「时:分:秒」并输出，格式如 1:1:1（不补零）。",
    "inputDesc": "一个非负整数 s（0 ≤ s ≤ 86400）",
    "outputDesc": "形如 h:m:s",
    "samples": [
      {
        "in": "3661\n",
        "out": "1:1:1\n"
      },
      {
        "in": "59\n",
        "out": "0:0:59\n"
      }
    ],
    "tests": [
      {
        "in": "3661\n",
        "out": "1:1:1\n"
      },
      {
        "in": "59\n",
        "out": "0:0:59\n"
      },
      {
        "in": "3600\n",
        "out": "1:0:0\n"
      },
      {
        "in": "0\n",
        "out": "0:0:0\n"
      },
      {
        "in": "86399\n",
        "out": "23:59:59\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int s;\n    scanf(\"%d\", &s);\n    printf(\"%d:%d:%d\\n\", s / 3600, s % 3600 / 60, s % 60);\n    return 0;\n}\n"
  },
  {
    "id": "c2-01",
    "chapter": "第2章 分支结构与逻辑判断",
    "level": 1,
    "title": "判断奇偶",
    "desc": "读入一个整数，是奇数输出 odd，偶数输出 even。",
    "inputDesc": "一个整数 n（-10^9 ≤ n ≤ 10^9）",
    "outputDesc": "odd 或 even",
    "samples": [
      {
        "in": "7\n",
        "out": "odd\n"
      },
      {
        "in": "8\n",
        "out": "even\n"
      }
    ],
    "tests": [
      {
        "in": "7\n",
        "out": "odd\n"
      },
      {
        "in": "8\n",
        "out": "even\n"
      },
      {
        "in": "0\n",
        "out": "even\n"
      },
      {
        "in": "-3\n",
        "out": "odd\n"
      },
      {
        "in": "-1\n",
        "out": "odd\n"
      },
      {
        "in": "1000000\n",
        "out": "even\n"
      },
      {
        "in": "-2\n",
        "out": "even\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    if (n % 2 != 0)\n        printf(\"odd\\n\");\n    else\n        printf(\"even\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c2-02",
    "chapter": "第2章 分支结构与逻辑判断",
    "level": 1,
    "title": "三个数的最大值",
    "desc": "读入三个整数，输出其中最大的一个。",
    "inputDesc": "一行三个整数 a、b、c（-10^9 ≤ a,b,c ≤ 10^9）",
    "outputDesc": "一个整数",
    "samples": [
      {
        "in": "1 5 3\n",
        "out": "5\n"
      }
    ],
    "tests": [
      {
        "in": "1 5 3\n",
        "out": "5\n"
      },
      {
        "in": "9 9 2\n",
        "out": "9\n"
      },
      {
        "in": "-1 -5 -3\n",
        "out": "-1\n"
      },
      {
        "in": "1000 1000 1000\n",
        "out": "1000\n"
      },
      {
        "in": "-1000 -1000 -1000\n",
        "out": "-1000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int a, b, c, max;\n    scanf(\"%d %d %d\", &a, &b, &c);\n    max = a;\n    if (b > max) max = b;\n    if (c > max) max = c;\n    printf(\"%d\\n\", max);\n    return 0;\n}\n"
  },
  {
    "id": "c2-03",
    "chapter": "第2章 分支结构与逻辑判断",
    "level": 1,
    "title": "成绩等级",
    "desc": "按分数输出等级：90 及以上 A，80–89 B，70–79 C，60–69 D，60 以下 E。",
    "inputDesc": "一个整数分数（0 ≤ s ≤ 100）",
    "outputDesc": "A / B / C / D / E",
    "samples": [
      {
        "in": "95\n",
        "out": "A\n"
      },
      {
        "in": "85\n",
        "out": "B\n"
      }
    ],
    "tests": [
      {
        "in": "95\n",
        "out": "A\n"
      },
      {
        "in": "85\n",
        "out": "B\n"
      },
      {
        "in": "70\n",
        "out": "C\n"
      },
      {
        "in": "60\n",
        "out": "D\n"
      },
      {
        "in": "59\n",
        "out": "E\n"
      },
      {
        "in": "100\n",
        "out": "A\n"
      },
      {
        "in": "89\n",
        "out": "B\n"
      },
      {
        "in": "0\n",
        "out": "E\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int s;\n    scanf(\"%d\", &s);\n    if (s >= 90) printf(\"A\\n\");\n    else if (s >= 80) printf(\"B\\n\");\n    else if (s >= 70) printf(\"C\\n\");\n    else if (s >= 60) printf(\"D\\n\");\n    else printf(\"E\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c2-04",
    "chapter": "第2章 分支结构与逻辑判断",
    "level": 1,
    "title": "闰年判断",
    "desc": "判断某年是否为闰年：能被 4 整除但不能被 100 整除，或能被 400 整除。是输出 yes，否则 no。",
    "inputDesc": "一个整数年份 y（1 ≤ y ≤ 9999）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "2024\n",
        "out": "yes\n"
      },
      {
        "in": "2023\n",
        "out": "no\n"
      }
    ],
    "tests": [
      {
        "in": "2024\n",
        "out": "yes\n"
      },
      {
        "in": "2023\n",
        "out": "no\n"
      },
      {
        "in": "1900\n",
        "out": "no\n"
      },
      {
        "in": "2000\n",
        "out": "yes\n"
      },
      {
        "in": "2100\n",
        "out": "no\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int y;\n    scanf(\"%d\", &y);\n    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)\n        printf(\"yes\\n\");\n    else\n        printf(\"no\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c3-02",
    "chapter": "第3章 单层循环与数值计算",
    "level": 1,
    "title": "打印 1 到 N",
    "desc": "读入正整数 N，按从小到大输出 1 到 N，每个数占一行。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 1000）",
    "outputDesc": "共 N 行",
    "samples": [
      {
        "in": "3\n",
        "out": "1\n2\n3\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "1\n2\n3\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "5\n",
        "out": "1\n2\n3\n4\n5\n"
      },
      {
        "in": "1000\n",
        "out": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100\n101\n102\n103\n104\n105\n106\n107\n108\n109\n110\n111\n112\n113\n114\n115\n116\n117\n118\n119\n120\n121\n122\n123\n124\n125\n126\n127\n128\n129\n130\n131\n132\n133\n134\n135\n136\n137\n138\n139\n140\n141\n142\n143\n144\n145\n146\n147\n148\n149\n150\n151\n152\n153\n154\n155\n156\n157\n158\n159\n160\n161\n162\n163\n164\n165\n166\n167\n168\n169\n170\n171\n172\n173\n174\n175\n176\n177\n178\n179\n180\n181\n182\n183\n184\n185\n186\n187\n188\n189\n190\n191\n192\n193\n194\n195\n196\n197\n198\n199\n200\n201\n202\n203\n204\n205\n206\n207\n208\n209\n210\n211\n212\n213\n214\n215\n216\n217\n218\n219\n220\n221\n222\n223\n224\n225\n226\n227\n228\n229\n230\n231\n232\n233\n234\n235\n236\n237\n238\n239\n240\n241\n242\n243\n244\n245\n246\n247\n248\n249\n250\n251\n252\n253\n254\n255\n256\n257\n258\n259\n260\n261\n262\n263\n264\n265\n266\n267\n268\n269\n270\n271\n272\n273\n274\n275\n276\n277\n278\n279\n280\n281\n282\n283\n284\n285\n286\n287\n288\n289\n290\n291\n292\n293\n294\n295\n296\n297\n298\n299\n300\n301\n302\n303\n304\n305\n306\n307\n308\n309\n310\n311\n312\n313\n314\n315\n316\n317\n318\n319\n320\n321\n322\n323\n324\n325\n326\n327\n328\n329\n330\n331\n332\n333\n334\n335\n336\n337\n338\n339\n340\n341\n342\n343\n344\n345\n346\n347\n348\n349\n350\n351\n352\n353\n354\n355\n356\n357\n358\n359\n360\n361\n362\n363\n364\n365\n366\n367\n368\n369\n370\n371\n372\n373\n374\n375\n376\n377\n378\n379\n380\n381\n382\n383\n384\n385\n386\n387\n388\n389\n390\n391\n392\n393\n394\n395\n396\n397\n398\n399\n400\n401\n402\n403\n404\n405\n406\n407\n408\n409\n410\n411\n412\n413\n414\n415\n416\n417\n418\n419\n420\n421\n422\n423\n424\n425\n426\n427\n428\n429\n430\n431\n432\n433\n434\n435\n436\n437\n438\n439\n440\n441\n442\n443\n444\n445\n446\n447\n448\n449\n450\n451\n452\n453\n454\n455\n456\n457\n458\n459\n460\n461\n462\n463\n464\n465\n466\n467\n468\n469\n470\n471\n472\n473\n474\n475\n476\n477\n478\n479\n480\n481\n482\n483\n484\n485\n486\n487\n488\n489\n490\n491\n492\n493\n494\n495\n496\n497\n498\n499\n500\n501\n502\n503\n504\n505\n506\n507\n508\n509\n510\n511\n512\n513\n514\n515\n516\n517\n518\n519\n520\n521\n522\n523\n524\n525\n526\n527\n528\n529\n530\n531\n532\n533\n534\n535\n536\n537\n538\n539\n540\n541\n542\n543\n544\n545\n546\n547\n548\n549\n550\n551\n552\n553\n554\n555\n556\n557\n558\n559\n560\n561\n562\n563\n564\n565\n566\n567\n568\n569\n570\n571\n572\n573\n574\n575\n576\n577\n578\n579\n580\n581\n582\n583\n584\n585\n586\n587\n588\n589\n590\n591\n592\n593\n594\n595\n596\n597\n598\n599\n600\n601\n602\n603\n604\n605\n606\n607\n608\n609\n610\n611\n612\n613\n614\n615\n616\n617\n618\n619\n620\n621\n622\n623\n624\n625\n626\n627\n628\n629\n630\n631\n632\n633\n634\n635\n636\n637\n638\n639\n640\n641\n642\n643\n644\n645\n646\n647\n648\n649\n650\n651\n652\n653\n654\n655\n656\n657\n658\n659\n660\n661\n662\n663\n664\n665\n666\n667\n668\n669\n670\n671\n672\n673\n674\n675\n676\n677\n678\n679\n680\n681\n682\n683\n684\n685\n686\n687\n688\n689\n690\n691\n692\n693\n694\n695\n696\n697\n698\n699\n700\n701\n702\n703\n704\n705\n706\n707\n708\n709\n710\n711\n712\n713\n714\n715\n716\n717\n718\n719\n720\n721\n722\n723\n724\n725\n726\n727\n728\n729\n730\n731\n732\n733\n734\n735\n736\n737\n738\n739\n740\n741\n742\n743\n744\n745\n746\n747\n748\n749\n750\n751\n752\n753\n754\n755\n756\n757\n758\n759\n760\n761\n762\n763\n764\n765\n766\n767\n768\n769\n770\n771\n772\n773\n774\n775\n776\n777\n778\n779\n780\n781\n782\n783\n784\n785\n786\n787\n788\n789\n790\n791\n792\n793\n794\n795\n796\n797\n798\n799\n800\n801\n802\n803\n804\n805\n806\n807\n808\n809\n810\n811\n812\n813\n814\n815\n816\n817\n818\n819\n820\n821\n822\n823\n824\n825\n826\n827\n828\n829\n830\n831\n832\n833\n834\n835\n836\n837\n838\n839\n840\n841\n842\n843\n844\n845\n846\n847\n848\n849\n850\n851\n852\n853\n854\n855\n856\n857\n858\n859\n860\n861\n862\n863\n864\n865\n866\n867\n868\n869\n870\n871\n872\n873\n874\n875\n876\n877\n878\n879\n880\n881\n882\n883\n884\n885\n886\n887\n888\n889\n890\n891\n892\n893\n894\n895\n896\n897\n898\n899\n900\n901\n902\n903\n904\n905\n906\n907\n908\n909\n910\n911\n912\n913\n914\n915\n916\n917\n918\n919\n920\n921\n922\n923\n924\n925\n926\n927\n928\n929\n930\n931\n932\n933\n934\n935\n936\n937\n938\n939\n940\n941\n942\n943\n944\n945\n946\n947\n948\n949\n950\n951\n952\n953\n954\n955\n956\n957\n958\n959\n960\n961\n962\n963\n964\n965\n966\n967\n968\n969\n970\n971\n972\n973\n974\n975\n976\n977\n978\n979\n980\n981\n982\n983\n984\n985\n986\n987\n988\n989\n990\n991\n992\n993\n994\n995\n996\n997\n998\n999\n1000\n"
      },
      {
        "in": "2\n",
        "out": "1\n2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) printf(\"%d\\n\", i);\n    return 0;\n}\n"
  },
  {
    "id": "c3-01",
    "chapter": "第3章 单层循环与数值计算",
    "level": 1,
    "title": "1 到 N 求和",
    "desc": "读入正整数 N，计算 1+2+…+N。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 100000）",
    "outputDesc": "和（可能超过 32 位整数范围）",
    "samples": [
      {
        "in": "100\n",
        "out": "5050\n"
      }
    ],
    "tests": [
      {
        "in": "100\n",
        "out": "5050\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "1000\n",
        "out": "500500\n"
      },
      {
        "in": "100000\n",
        "out": "5000050000\n"
      },
      {
        "in": "2\n",
        "out": "3\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long sum = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) sum += i;\n    printf(\"%lld\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c3-03",
    "chapter": "第3章 单层循环与数值计算",
    "level": 1,
    "title": "阶乘",
    "desc": "读入正整数 N，输出 N!。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 12）",
    "outputDesc": "N 的阶乘",
    "samples": [
      {
        "in": "5\n",
        "out": "120\n"
      }
    ],
    "tests": [
      {
        "in": "5\n",
        "out": "120\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "10\n",
        "out": "3628800\n"
      },
      {
        "in": "12\n",
        "out": "479001600\n"
      },
      {
        "in": "2\n",
        "out": "2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long f = 1;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) f *= i;\n    printf(\"%lld\\n\", f);\n    return 0;\n}\n"
  },
  {
    "id": "c13-08",
    "chapter": "第3章 单层循环与数值计算",
    "level": 1,
    "title": "统计正数负数零",
    "desc": "读入 n 个整数，统计其中正数、负数和零的个数，空格分隔输出。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "三个整数：正数个数 负数个数 零的个数",
    "samples": [
      {
        "in": "5\n1 -2 0 3 -4\n",
        "out": "2 2 1"
      }
    ],
    "tests": [
      {
        "in": "5\n1 -2 0 3 -4\n",
        "out": "2 2 1"
      },
      {
        "in": "1\n0\n",
        "out": "0 0 1"
      },
      {
        "in": "3\n-1 -2 -3\n",
        "out": "0 3 0"
      },
      {
        "in": "4\n0 0 1 -1\n",
        "out": "1 1 2\n"
      },
      {
        "in": "5\n1 2 3 4 5",
        "out": "5 0 0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a, p = 0, m = 0, z = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &a);\n        if (a > 0) p++;\n        else if (a < 0) m++;\n        else z++;\n    }\n    printf(\"%d %d %d\\n\", p, m, z);\n    return 0;\n}"
  },
  {
    "id": "c3-05",
    "chapter": "第3章 单层循环与数值计算",
    "level": 1,
    "title": "统计 3 或 5 的倍数",
    "desc": "统计 1 到 N 中能被 3 或 5 整除的整数个数。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 100000）",
    "outputDesc": "个数",
    "samples": [
      {
        "in": "10\n",
        "out": "5\n"
      }
    ],
    "tests": [
      {
        "in": "10\n",
        "out": "5\n"
      },
      {
        "in": "5\n",
        "out": "2\n"
      },
      {
        "in": "15\n",
        "out": "7\n"
      },
      {
        "in": "1\n",
        "out": "0\n"
      },
      {
        "in": "100000\n",
        "out": "46667\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, c = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++)\n        if (i % 3 == 0 || i % 5 == 0) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c3-04",
    "chapter": "第3章 单层循环与数值计算",
    "level": 1,
    "title": "各位数字之和",
    "desc": "读入一个正整数，输出它各位数字之和。",
    "inputDesc": "一个正整数 n（0 < n < 10^9）",
    "outputDesc": "各位数字之和",
    "samples": [
      {
        "in": "1234\n",
        "out": "10\n"
      }
    ],
    "tests": [
      {
        "in": "1234\n",
        "out": "10\n"
      },
      {
        "in": "5\n",
        "out": "5\n"
      },
      {
        "in": "999\n",
        "out": "27\n"
      },
      {
        "in": "999999999\n",
        "out": "81\n"
      },
      {
        "in": "100000000\n",
        "out": "1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, sum = 0;\n    scanf(\"%d\", &n);\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c13-05",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "逆序输出整数",
    "desc": "读入一个正整数，把它倒过来输出（去掉前导零，例如 1230 输出 321，100 输出 1）。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 10^9）",
    "outputDesc": "倒序后的整数",
    "samples": [
      {
        "in": "123\n",
        "out": "321"
      }
    ],
    "tests": [
      {
        "in": "123\n",
        "out": "321"
      },
      {
        "in": "1230\n",
        "out": "321"
      },
      {
        "in": "100\n",
        "out": "1"
      },
      {
        "in": "1200\n",
        "out": "21\n"
      },
      {
        "in": "1000000000\n",
        "out": "1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n, rev = 0;\n    scanf(\"%lld\", &n);\n    while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n    printf(\"%lld\\n\", rev);\n    return 0;\n}"
  },
  {
    "id": "c13-06",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "回文数判断",
    "desc": "判断一个正整数是不是回文数（正着读和反着读一样）。是输出 yes，否则 no。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 10^9）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "121\n",
        "out": "yes"
      }
    ],
    "tests": [
      {
        "in": "121\n",
        "out": "yes"
      },
      {
        "in": "123\n",
        "out": "no"
      },
      {
        "in": "1\n",
        "out": "yes"
      },
      {
        "in": "10\n",
        "out": "no\n"
      },
      {
        "in": "12321\n",
        "out": "yes\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n, m, rev = 0;\n    scanf(\"%lld\", &n);\n    m = n;\n    while (m > 0) { rev = rev * 10 + m % 10; m /= 10; }\n    printf(rev == n ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c13-07",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "累加到超过 N",
    "desc": "求最小的 n，使得 1+2+…+n 大于 N。",
    "inputDesc": "一个非负整数 N（0 ≤ N ≤ 10^9）",
    "outputDesc": "最小的 n",
    "samples": [
      {
        "in": "10\n",
        "out": "5"
      }
    ],
    "tests": [
      {
        "in": "10\n",
        "out": "5"
      },
      {
        "in": "0\n",
        "out": "1"
      },
      {
        "in": "100\n",
        "out": "14"
      },
      {
        "in": "1\n",
        "out": "2\n"
      },
      {
        "in": "1000000000\n",
        "out": "44721\n"
      },
      {
        "in": "3\n",
        "out": "3\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n, k = 0, s = 0;\n    scanf(\"%lld\", &n);\n    while (s <= n) { k++; s += k; }\n    printf(\"%lld\\n\", k);\n    return 0;\n}"
  },
  {
    "id": "c17-02",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "阶乘之和",
    "desc": "求 1! + 2! + … + n!。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 12）",
    "outputDesc": "和",
    "samples": [
      {
        "in": "3\n",
        "out": "9"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "9"
      },
      {
        "in": "1\n",
        "out": "1"
      },
      {
        "in": "5\n",
        "out": "153"
      },
      {
        "in": "2\n",
        "out": "3\n"
      },
      {
        "in": "12\n",
        "out": "522956313\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long f = 1, s = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) { f *= i; s += f; }\n    printf(\"%lld\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c17-06",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "完全平方数",
    "desc": "判断一个非负整数是不是完全平方数。是输出 yes，否则 no。",
    "inputDesc": "一个非负整数 n（0 ≤ n ≤ 10^9）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "16\n",
        "out": "yes"
      }
    ],
    "tests": [
      {
        "in": "16\n",
        "out": "yes"
      },
      {
        "in": "15\n",
        "out": "no"
      },
      {
        "in": "0\n",
        "out": "yes"
      },
      {
        "in": "1\n",
        "out": "yes\n"
      },
      {
        "in": "999999999\n",
        "out": "no\n"
      },
      {
        "in": "999950884\n",
        "out": "yes\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 0; i * i <= n; i++)\n        if (i * i == n) { printf(\"yes\\n\"); return 0; }\n    printf(\"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c13-01",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "水仙花数",
    "desc": "输出 100 到 999 之间所有的水仙花数（各位数字的立方和等于它本身），每个占一行。",
    "inputDesc": "无输入",
    "outputDesc": "每行一个水仙花数",
    "samples": [
      {
        "in": "",
        "out": "153\n370\n371\n407"
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "153\n370\n371\n407"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, a, b, c;\n    for (n = 100; n <= 999; n++) {\n        a = n / 100; b = n / 10 % 10; c = n % 10;\n        if (a * a * a + b * b * b + c * c * c == n) printf(\"%d\\n\", n);\n    }\n    return 0;\n}"
  },
  {
    "id": "c13-03",
    "chapter": "第3章 单层循环与数值计算",
    "level": 2,
    "title": "最大公约数与最小公倍数",
    "desc": "读入两个正整数，输出它们的最大公约数和最小公倍数，空格分隔（最小公倍数可能超过 32 位整数范围）。",
    "inputDesc": "一行两个正整数 a、b（1 ≤ a,b ≤ 10^6）",
    "outputDesc": "两个整数：gcd lcm",
    "samples": [
      {
        "in": "12 18\n",
        "out": "6 36"
      }
    ],
    "tests": [
      {
        "in": "12 18\n",
        "out": "6 36"
      },
      {
        "in": "7 13\n",
        "out": "1 91"
      },
      {
        "in": "100 25\n",
        "out": "25 100"
      },
      {
        "in": "1 1\n",
        "out": "1 1\n"
      },
      {
        "in": "1000000 999999\n",
        "out": "1 999999000000\n"
      },
      {
        "in": "999999 1000000\n",
        "out": "1 999999000000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long a, b, x, y, t;\n    scanf(\"%lld %lld\", &a, &b);\n    x = a; y = b;\n    while (y != 0) { t = x % y; x = y; y = t; }\n    printf(\"%lld %lld\\n\", x, a / x * b);\n    return 0;\n}"
  },
  {
    "id": "c17-05",
    "chapter": "第3章 单层循环与数值计算",
    "level": 3,
    "title": "求平方根（保留两位）",
    "desc": "读入一个非负数 x，用牛顿迭代法求它的平方根，保留两位小数输出；x = 0 时直接输出 0.00。",
    "inputDesc": "一个非负实数 x（0 ≤ x ≤ 10^9）",
    "outputDesc": "平方根，保留两位小数",
    "samples": [
      {
        "in": "2\n",
        "out": "1.41"
      }
    ],
    "tests": [
      {
        "in": "2\n",
        "out": "1.41"
      },
      {
        "in": "0\n",
        "out": "0.00"
      },
      {
        "in": "100\n",
        "out": "10.00"
      },
      {
        "in": "0.25\n",
        "out": "0.50\n"
      },
      {
        "in": "9\n",
        "out": "3.00\n"
      },
      {
        "in": "0.01\n",
        "out": "0.10\n"
      },
      {
        "in": "1000000000\n",
        "out": "31622.78\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <math.h>\n\nint main(void)\n{\n    double x, g, next;\n    int i;\n    if (scanf(\"%lf\", &x) != 1) return 0;\n    if (x == 0.0) { printf(\"0.00\\n\"); return 0; }\n    g = x;\n    for (i = 0; i < 100; i++) {\n        next = (g + x / g) / 2.0;\n        if (fabs(next - g) < 1e-12) { g = next; break; }\n        g = next;\n    }\n    printf(\"%.2f\\n\", g);\n    return 0;\n}\n"
  },
  {
    "id": "c7-02",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 1,
    "title": "直角三角形（星号）",
    "desc": "读入 N，输出 N 行星号：第 i 行有 i 个 *。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 20）",
    "outputDesc": "共 N 行",
    "samples": [
      {
        "in": "3\n",
        "out": "*\n**\n***\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "*\n**\n***\n"
      },
      {
        "in": "1\n",
        "out": "*\n"
      },
      {
        "in": "5\n",
        "out": "*\n**\n***\n****\n*****\n"
      },
      {
        "in": "2\n",
        "out": "*\n**\n"
      },
      {
        "in": "20\n",
        "out": "*\n**\n***\n****\n*****\n******\n*******\n********\n*********\n**********\n***********\n************\n*************\n**************\n***************\n****************\n*****************\n******************\n*******************\n********************\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) putchar('*');\n        putchar('\\n');\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-03",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 1,
    "title": "倒直角三角形",
    "desc": "读入 N，输出 N 行星号：第 i 行有 N-i+1 个 *（逐行减少）。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 20）",
    "outputDesc": "共 N 行",
    "samples": [
      {
        "in": "3\n",
        "out": "***\n**\n*\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "***\n**\n*\n"
      },
      {
        "in": "1\n",
        "out": "*\n"
      },
      {
        "in": "4\n",
        "out": "****\n***\n**\n*\n"
      },
      {
        "in": "2\n",
        "out": "**\n*\n"
      },
      {
        "in": "20\n",
        "out": "********************\n*******************\n******************\n*****************\n****************\n***************\n**************\n*************\n************\n***********\n**********\n*********\n********\n*******\n******\n*****\n****\n***\n**\n*\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= n - i + 1; j++) putchar('*');\n        putchar('\\n');\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-04",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 1,
    "title": "数字三角形",
    "desc": "读入 N，第 i 行输出 1 到 i，数字之间一个空格，行末无空格。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 20）",
    "outputDesc": "共 N 行",
    "samples": [
      {
        "in": "3\n",
        "out": "1\n1 2\n1 2 3\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "1\n1 2\n1 2 3\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "4\n",
        "out": "1\n1 2\n1 2 3\n1 2 3 4\n"
      },
      {
        "in": "2\n",
        "out": "1\n1 2\n"
      },
      {
        "in": "20\n",
        "out": "1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6\n1 2 3 4 5 6 7\n1 2 3 4 5 6 7 8\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9 10\n1 2 3 4 5 6 7 8 9 10 11\n1 2 3 4 5 6 7 8 9 10 11 12\n1 2 3 4 5 6 7 8 9 10 11 12 13\n1 2 3 4 5 6 7 8 9 10 11 12 13 14\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) {\n            if (j > 1) printf(\" \");\n            printf(\"%d\", j);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-01",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 2,
    "title": "九九乘法表（前 N 行）",
    "desc": "读入 N，输出乘法表前 N 行。第 i 行输出 j=1..i 的「j*i=积」，算式之间用一个空格分隔，行末无空格。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 9）",
    "outputDesc": "共 N 行",
    "samples": [
      {
        "in": "3\n",
        "out": "1*1=1\n1*2=2 2*2=4\n1*3=3 2*3=6 3*3=9\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "1*1=1\n1*2=2 2*2=4\n1*3=3 2*3=6 3*3=9\n"
      },
      {
        "in": "1\n",
        "out": "1*1=1\n"
      },
      {
        "in": "4\n",
        "out": "1*1=1\n1*2=2 2*2=4\n1*3=3 2*3=6 3*3=9\n1*4=4 2*4=8 3*4=12 4*4=16\n"
      },
      {
        "in": "9\n",
        "out": "1*1=1\n1*2=2 2*2=4\n1*3=3 2*3=6 3*3=9\n1*4=4 2*4=8 3*4=12 4*4=16\n1*5=5 2*5=10 3*5=15 4*5=20 5*5=25\n1*6=6 2*6=12 3*6=18 4*6=24 5*6=30 6*6=36\n1*7=7 2*7=14 3*7=21 4*7=28 5*7=35 6*7=42 7*7=49\n1*8=8 2*8=16 3*8=24 4*8=32 5*8=40 6*8=48 7*8=56 8*8=64\n1*9=9 2*9=18 3*9=27 4*9=36 5*9=45 6*9=54 7*9=63 8*9=72 9*9=81\n"
      },
      {
        "in": "2\n",
        "out": "1*1=1\n1*2=2 2*2=4\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) {\n            if (j > 1) printf(\" \");\n            printf(\"%d*%d=%d\", j, i, i * j);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-05",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 2,
    "title": "统计素数个数",
    "desc": "统计 1 到 N 之间素数的个数（用嵌套循环判断每个数，1 不是素数）。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 10000）",
    "outputDesc": "素数的个数",
    "samples": [
      {
        "in": "10\n",
        "out": "4\n"
      }
    ],
    "tests": [
      {
        "in": "10\n",
        "out": "4\n"
      },
      {
        "in": "1\n",
        "out": "0\n"
      },
      {
        "in": "2\n",
        "out": "1\n"
      },
      {
        "in": "100\n",
        "out": "25\n"
      },
      {
        "in": "10000\n",
        "out": "1229\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, c = 0, isp;\n    scanf(\"%d\", &n);\n    for (i = 2; i <= n; i++) {\n        isp = 1;\n        for (j = 2; j * j <= i; j++)\n            if (i % j == 0) { isp = 0; break; }\n        if (isp) c++;\n    }\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c13-02",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 3,
    "title": "完数",
    "desc": "输出 2 到 1000 之间所有的完数（除自身以外的因子之和等于它本身），每个占一行。",
    "inputDesc": "无输入",
    "outputDesc": "每行一个完数",
    "samples": [
      {
        "in": "",
        "out": "6\n28\n496"
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "6\n28\n496"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, s;\n    for (n = 2; n <= 1000; n++) {\n        s = 0;\n        for (i = 1; i < n; i++) if (n % i == 0) s += i;\n        if (s == n) printf(\"%d\\n\", n);\n    }\n    return 0;\n}"
  },
  {
    "id": "c13-04",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 3,
    "title": "质因数分解",
    "desc": "读入一个大于 1 的整数，按从小到大的顺序输出它的质因数（重复的质因数按重数逐次输出），每个因子单独输出一行。例如 12 依次输出 2、2、3。",
    "inputDesc": "一个整数 n（2 ≤ n ≤ 100000）",
    "outputDesc": "每行一个质因子",
    "samples": [
      {
        "in": "90\n",
        "out": "2\n3\n3\n5"
      }
    ],
    "tests": [
      {
        "in": "90\n",
        "out": "2\n3\n3\n5"
      },
      {
        "in": "7\n",
        "out": "7"
      },
      {
        "in": "1024\n",
        "out": "2\n2\n2\n2\n2\n2\n2\n2\n2\n2"
      },
      {
        "in": "2\n",
        "out": "2\n"
      },
      {
        "in": "100000\n",
        "out": "2\n2\n2\n2\n2\n5\n5\n5\n5\n5\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 2; i * i <= n; i++)\n        while (n % i == 0) { printf(\"%d\\n\", i); n /= i; }\n    if (n > 1) printf(\"%d\\n\", n);\n    return 0;\n}"
  },
  {
    "id": "c17-07",
    "chapter": "第4章 嵌套循环与图形打印",
    "level": 3,
    "title": "素数对",
    "desc": "统计不大于 N 的素数中，相差 2 的素数对（如 3 和 5）有多少对。",
    "inputDesc": "一个正整数 N（2 ≤ N ≤ 10000）",
    "outputDesc": "对数",
    "samples": [
      {
        "in": "10\n",
        "out": "2"
      }
    ],
    "tests": [
      {
        "in": "10\n",
        "out": "2"
      },
      {
        "in": "5\n",
        "out": "1"
      },
      {
        "in": "20\n",
        "out": "4"
      },
      {
        "in": "2\n",
        "out": "0\n"
      },
      {
        "in": "10000\n",
        "out": "205\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint isp(int n)\n{\n    int i;\n    if (n < 2) return 0;\n    for (i = 2; i * i <= n; i++) if (n % i == 0) return 0;\n    return 1;\n}\n\nint main(void)\n{\n    int n, i, c = 0;\n    scanf(\"%d\", &n);\n    for (i = 3; i + 2 <= n; i += 2)\n        if (isp(i) && isp(i + 2)) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c4-01",
    "chapter": "第5章 一维数组与统计",
    "level": 1,
    "title": "数组最大值",
    "desc": "先读入整数 n，再读入 n 个整数，输出其中的最大值。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "最大值",
    "samples": [
      {
        "in": "5\n3 9 2 9 1\n",
        "out": "9\n"
      }
    ],
    "tests": [
      {
        "in": "5\n3 9 2 9 1\n",
        "out": "9\n"
      },
      {
        "in": "1\n-7\n",
        "out": "-7\n"
      },
      {
        "in": "4\n-5 -2 -9 -1\n",
        "out": "-1\n"
      },
      {
        "in": "2\n-5 -9\n",
        "out": "-5\n"
      },
      {
        "in": "100\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100\n",
        "out": "100\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], max;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    max = a[0];\n    for (i = 1; i < n; i++)\n        if (a[i] > max) max = a[i];\n    printf(\"%d\\n\", max);\n    return 0;\n}\n"
  },
  {
    "id": "c4-02",
    "chapter": "第5章 一维数组与统计",
    "level": 1,
    "title": "逆序输出",
    "desc": "读入 n 个整数，按相反顺序输出，数字之间用一个空格分隔。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "逆序的 n 个整数",
    "samples": [
      {
        "in": "4\n1 2 3 4\n",
        "out": "4 3 2 1\n"
      }
    ],
    "tests": [
      {
        "in": "4\n1 2 3 4\n",
        "out": "4 3 2 1\n"
      },
      {
        "in": "1\n9\n",
        "out": "9\n"
      },
      {
        "in": "3\n-1 0 1\n",
        "out": "1 0 -1\n"
      },
      {
        "in": "2\n7 8\n",
        "out": "8 7\n"
      },
      {
        "in": "100\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100\n",
        "out": "100 99 98 97 96 95 94 93 92 91 90 89 88 87 86 85 84 83 82 81 80 79 78 77 76 75 74 73 72 71 70 69 68 67 66 65 64 63 62 61 60 59 58 57 56 55 54 53 52 51 50 49 48 47 46 45 44 43 42 41 40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = n - 1; i >= 0; i--) {\n        printf(\"%d\", a[i]);\n        if (i > 0) printf(\" \");\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c4-04",
    "chapter": "第5章 一维数组与统计",
    "level": 1,
    "title": "大于平均值的个数",
    "desc": "读入 n 个整数，统计其中严格大于平均值的数的个数（平均值按实数计算）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "个数",
    "samples": [
      {
        "in": "5\n1 2 3 4 5\n",
        "out": "2\n"
      }
    ],
    "tests": [
      {
        "in": "5\n1 2 3 4 5\n",
        "out": "2\n"
      },
      {
        "in": "3\n5 5 5\n",
        "out": "0\n"
      },
      {
        "in": "4\n1 2 10 11\n",
        "out": "2\n"
      },
      {
        "in": "3\n0 0 0\n",
        "out": "0\n"
      },
      {
        "in": "1\n-7\n",
        "out": "0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], c = 0;\n    double sum = 0, avg;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) { scanf(\"%d\", &a[i]); sum += a[i]; }\n    avg = sum / n;\n    for (i = 0; i < n; i++)\n        if (a[i] > avg) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c15-05",
    "chapter": "第5章 一维数组与统计",
    "level": 1,
    "title": "统计数字出现次数",
    "desc": "读入 n 个 0~9 之间的整数，输出 0 到 9 各数字出现的次数，空格分隔。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个 0~9 的整数",
    "outputDesc": "10 个整数",
    "samples": [
      {
        "in": "5\n1 1 2 9 0\n",
        "out": "1 2 1 0 0 0 0 0 0 1"
      }
    ],
    "tests": [
      {
        "in": "5\n1 1 2 9 0\n",
        "out": "1 2 1 0 0 0 0 0 0 1"
      },
      {
        "in": "1\n5\n",
        "out": "0 0 0 0 0 1 0 0 0 0"
      },
      {
        "in": "1\n0\n",
        "out": "1 0 0 0 0 0 0 0 0 0\n"
      },
      {
        "in": "10\n0 1 2 3 4 5 6 7 8 9\n",
        "out": "1 1 1 1 1 1 1 1 1 1\n"
      },
      {
        "in": "100\n0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9\n",
        "out": "10 10 10 10 10 10 10 10 10 10\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, x, c[10] = {0};\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) { scanf(\"%d\", &x); if (x >= 0 && x <= 9) c[x]++; }\n    for (i = 0; i < 10; i++) { if (i) printf(\" \"); printf(\"%d\", c[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c20-03",
    "chapter": "第5章 一维数组与统计",
    "level": 2,
    "title": "成绩分段统计",
    "desc": "读入 n 个成绩，按「不及格(<60)、60-69、70-79、80-89、90-100」五段统计人数，空格分隔输出。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数成绩（0 ≤ 成绩 ≤ 100）",
    "outputDesc": "五个整数",
    "samples": [
      {
        "in": "6\n55 65 75 85 95 100\n",
        "out": "1 1 1 1 2"
      }
    ],
    "tests": [
      {
        "in": "6\n55 65 75 85 95 100\n",
        "out": "1 1 1 1 2"
      },
      {
        "in": "1\n59\n",
        "out": "1 0 0 0 0"
      },
      {
        "in": "10\n0 59 60 69 70 79 80 89 90 100\n",
        "out": "2 2 2 2 2\n"
      },
      {
        "in": "1\n100\n",
        "out": "0 0 0 0 1\n"
      },
      {
        "in": "100\n0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n",
        "out": "100 0 0 0 0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, s, c[5] = {0, 0, 0, 0, 0};\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &s);\n        if (s < 60) c[0]++;\n        else if (s < 70) c[1]++;\n        else if (s < 80) c[2]++;\n        else if (s < 90) c[3]++;\n        else c[4]++;\n    }\n    for (i = 0; i < 5; i++) { if (i) printf(\" \"); printf(\"%d\", c[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c15-07",
    "chapter": "第5章 一维数组与统计",
    "level": 2,
    "title": "删除最大值",
    "desc": "读入 n 个整数，删除其中最大值（只删除一个，若并列删第一个），其余按原顺序输出；剩余元素为空（n = 1）时输出一个空行。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^9 ≤ ai ≤ 10^9）",
    "outputDesc": "剩下的 n-1 个数，空格分隔（n = 1 时输出空行）",
    "samples": [
      {
        "in": "5\n3 9 2 9 1\n",
        "out": "3 2 9 1"
      }
    ],
    "tests": [
      {
        "in": "5\n3 9 2 9 1\n",
        "out": "3 2 9 1"
      },
      {
        "in": "1\n5\n",
        "out": "\n"
      },
      {
        "in": "3\n-1 -5 -3\n",
        "out": "-5 -3"
      },
      {
        "in": "4\n7 7 7 7\n",
        "out": "7 7 7\n"
      },
      {
        "in": "2\n-1000000000 1000000000\n",
        "out": "-1000000000\n"
      },
      {
        "in": "3\n5 1 5\n",
        "out": "1 5\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, k = 0, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 1; i < n; i++) if (a[i] > a[k]) k = i;\n    int first = 1;\n    for (i = 0; i < n; i++) {\n        if (i == k) continue;\n        if (!first) printf(\" \");\n        printf(\"%d\", a[i]);\n        first = 0;\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c15-04",
    "chapter": "第5章 一维数组与统计",
    "level": 2,
    "title": "第二大的数",
    "desc": "读入 n 个整数，输出其中第二大的不同值；若不存在（全部相同或只有一个数）输出 none。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^9 ≤ ai ≤ 10^9）",
    "outputDesc": "第二大的不同值，或 none",
    "samples": [
      {
        "in": "5\n3 9 2 9 1\n",
        "out": "3"
      }
    ],
    "tests": [
      {
        "in": "5\n3 9 2 9 1\n",
        "out": "3\n"
      },
      {
        "in": "3\n5 5 5\n",
        "out": "none\n"
      },
      {
        "in": "2\n1 2\n",
        "out": "1\n"
      },
      {
        "in": "3\n0 5 0\n",
        "out": "0\n"
      },
      {
        "in": "4\n-10 -2 -5 -2\n",
        "out": "-5\n"
      },
      {
        "in": "1\n42\n",
        "out": "none\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, x, max = 0, second = 0, hasMax = 0, hasSecond = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (!hasMax) {\n            max = x;\n            hasMax = 1;\n        } else if (x > max) {\n            second = max;\n            hasSecond = 1;\n            max = x;\n        } else if (x < max && (!hasSecond || x > second)) {\n            second = x;\n            hasSecond = 1;\n        }\n    }\n    if (!hasSecond) printf(\"none\\n\");\n    else printf(\"%d\\n\", second);\n    return 0;\n}\n"
  },
  {
    "id": "c20-02",
    "chapter": "第5章 一维数组与统计",
    "level": 2,
    "title": "日期是这一年的第几天",
    "desc": "读入年月日，输出它是这一年的第几天（需要考虑闰年）。",
    "inputDesc": "一行三个整数：年 月 日（1 ≤ 年 ≤ 9999，1 ≤ 月 ≤ 12，日为该月合法日期）",
    "outputDesc": "第几天",
    "samples": [
      {
        "in": "2024 3 1\n",
        "out": "61"
      }
    ],
    "tests": [
      {
        "in": "2024 3 1\n",
        "out": "61"
      },
      {
        "in": "2023 3 1\n",
        "out": "60"
      },
      {
        "in": "2024 1 1\n",
        "out": "1"
      },
      {
        "in": "2000 2 29\n",
        "out": "60\n"
      },
      {
        "in": "1900 2 28\n",
        "out": "59\n"
      },
      {
        "in": "1900 3 1\n",
        "out": "60\n"
      },
      {
        "in": "2000 3 1\n",
        "out": "61\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int y, m, d, i, days = 0;\n    int tab[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};\n    scanf(\"%d %d %d\", &y, &m, &d);\n    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) tab[1] = 29;\n    for (i = 0; i < m - 1; i++) days += tab[i];\n    days += d;\n    printf(\"%d\\n\", days);\n    return 0;\n}"
  },
  {
    "id": "c4-03",
    "chapter": "第6章 排序与查找算法",
    "level": 1,
    "title": "冒泡排序",
    "desc": "读入 n 个整数，按从小到大排序后输出，数字之间用一个空格分隔。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^9 ≤ ai ≤ 10^9）",
    "outputDesc": "升序排列的 n 个整数",
    "samples": [
      {
        "in": "5\n5 3 1 4 2\n",
        "out": "1 2 3 4 5\n"
      }
    ],
    "tests": [
      {
        "in": "5\n5 3 1 4 2\n",
        "out": "1 2 3 4 5\n"
      },
      {
        "in": "3\n2 2 1\n",
        "out": "1 2 2\n"
      },
      {
        "in": "1\n0\n",
        "out": "0\n"
      },
      {
        "in": "6\n6 5 4 3 2 1\n",
        "out": "1 2 3 4 5 6\n"
      },
      {
        "in": "5\n3 -1 0 -1 2\n",
        "out": "-1 -1 0 2 3\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, t, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j] > a[j + 1]) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) {\n        printf(\"%d\", a[i]);\n        if (i < n - 1) printf(\" \");\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c15-01",
    "chapter": "第6章 排序与查找算法",
    "level": 2,
    "title": "选择排序（第 k 趟状态）",
    "desc": "读入 n 个整数和趟数 k，模拟升序选择排序（下标从 0 开始）：第 t 趟（t = 1..k）在下标 t-1 到 n-1 中找最小元素（若有并列取最先出现的），并与下标为 t-1 的元素交换。输出执行完第 k 趟后的数组。",
    "inputDesc": "第一行两个整数 n、k（2 ≤ n ≤ 100，1 ≤ k ≤ n-1）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "第 k 趟选择排序后的 n 个整数，空格分隔",
    "samples": [
      {
        "in": "5 2\n5 3 1 4 2\n",
        "out": "1 2 5 4 3\n"
      }
    ],
    "tests": [
      {
        "in": "5 2\n5 3 1 4 2\n",
        "out": "1 2 5 4 3\n"
      },
      {
        "in": "5 1\n5 3 1 4 2\n",
        "out": "1 3 5 4 2\n"
      },
      {
        "in": "5 4\n5 3 1 4 2\n",
        "out": "1 2 3 4 5\n"
      },
      {
        "in": "4 2\n-2 5 -2 0\n",
        "out": "-2 -2 5 0\n"
      },
      {
        "in": "2 1\n9 -3\n",
        "out": "-3 9\n"
      },
      {
        "in": "4 1\n3 1 1 2\n",
        "out": "1 3 1 2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, k, i, j, minIdx, t, a[105];\n    scanf(\"%d %d\", &n, &k);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < k && i < n - 1; i++) {\n        minIdx = i;\n        for (j = i + 1; j < n; j++) {\n            if (a[j] < a[minIdx]) minIdx = j;\n        }\n        if (minIdx != i) {\n            t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;\n        }\n    }\n    for (i = 0; i < n; i++) {\n        if (i) printf(\" \");\n        printf(\"%d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c15-03",
    "chapter": "第6章 排序与查找算法",
    "level": 2,
    "title": "二分查找",
    "desc": "读入一个非递减（升序，可含重复值）数组和一个待查找的数，输出它第一次出现的下标（从 0 开始）；找不到输出 -1。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个升序整数（-10^9 ≤ ai ≤ 10^9，可含重复值）；第三行待查找的数（-10^9 ≤ key ≤ 10^9）",
    "outputDesc": "下标或 -1",
    "samples": [
      {
        "in": "5\n1 3 5 7 9\n7\n",
        "out": "3"
      }
    ],
    "tests": [
      {
        "in": "5\n1 3 5 7 9\n7\n",
        "out": "3"
      },
      {
        "in": "5\n1 3 5 7 9\n4\n",
        "out": "-1"
      },
      {
        "in": "1\n5\n5\n",
        "out": "0"
      },
      {
        "in": "5\n-9 -3 0 4 12\n-9\n",
        "out": "0\n"
      },
      {
        "in": "5\n-9 -3 0 4 12\n12\n",
        "out": "4\n"
      },
      {
        "in": "5\n-9 -3 0 4 12\n100\n",
        "out": "-1\n"
      },
      {
        "in": "5\n1 2 2 2 5\n2\n",
        "out": "1\n"
      },
      {
        "in": "5\n1 3 5 5 7\n5\n",
        "out": "2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, key, a[100], lo, hi, mid, ans = -1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &key);\n    lo = 0; hi = n - 1;\n    while (lo <= hi) {\n        mid = (lo + hi) / 2;\n        if (a[mid] < key) {\n            lo = mid + 1;\n        } else {\n            if (a[mid] == key) ans = mid;\n            hi = mid - 1;\n        }\n    }\n    printf(\"%d\\n\", ans);\n    return 0;\n}\n"
  },
  {
    "id": "c15-06",
    "chapter": "第6章 排序与查找算法",
    "level": 2,
    "title": "按绝对值升序排序",
    "desc": "读入 n 个整数，按绝对值从小到大排序输出；若两个数绝对值相等，数值较小（负数）的排在前面。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "排序后的 n 个整数，空格分隔",
    "samples": [
      {
        "in": "5\n3 -2 2 0 -5\n",
        "out": "0 -2 2 3 -5\n"
      }
    ],
    "tests": [
      {
        "in": "5\n3 -2 2 0 -5\n",
        "out": "0 -2 2 3 -5\n"
      },
      {
        "in": "4\n-1 1 -1 1\n",
        "out": "-1 -1 1 1\n"
      },
      {
        "in": "1\n-7\n",
        "out": "-7\n"
      },
      {
        "in": "5\n-10 -3 -1 -8 -2\n",
        "out": "-1 -2 -3 -8 -10\n"
      },
      {
        "in": "6\n4 -4 0 -100 100 2\n",
        "out": "0 2 -4 4 -100 100\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int n, i, j, t, a[105];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n - 1; i++) {\n        for (j = 0; j < n - 1 - i; j++) {\n            int da = abs(a[j]), db = abs(a[j + 1]);\n            if (da > db || (da == db && a[j] > a[j + 1])) {\n                t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n            }\n        }\n    }\n    for (i = 0; i < n; i++) {\n        if (i) printf(\" \");\n        printf(\"%d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c15-02",
    "chapter": "第6章 排序与查找算法",
    "level": 3,
    "title": "合并两个有序数组",
    "desc": "读入两个已按升序排列的整数数组，用双指针法将它们合并为一个升序数组并输出（保留重复元素）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100），第二行 n 个升序整数（-10^9 ≤ ai ≤ 10^9）；第三行 m（1 ≤ m ≤ 100），第四行 m 个升序整数（-10^9 ≤ bi ≤ 10^9）",
    "outputDesc": "一行 n+m 个升序整数，空格分隔",
    "samples": [
      {
        "in": "3\n1 4 7\n4\n2 4 6 8\n",
        "out": "1 2 4 4 6 7 8\n"
      }
    ],
    "tests": [
      {
        "in": "3\n1 4 7\n4\n2 4 6 8\n",
        "out": "1 2 4 4 6 7 8\n"
      },
      {
        "in": "1\n5\n1\n-3\n",
        "out": "-3 5\n"
      },
      {
        "in": "3\n-10 -5 0\n3\n-8 -5 2\n",
        "out": "-10 -8 -5 -5 0 2\n"
      },
      {
        "in": "2\n1 2\n3\n10 20 30\n",
        "out": "1 2 10 20 30\n"
      },
      {
        "in": "4\n5 5 5 5\n2\n5 5\n",
        "out": "5 5 5 5 5 5\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i = 0, j = 0, k = 0, a[105], b[105], c[210];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &m);\n    for (j = 0; j < m; j++) scanf(\"%d\", &b[j]);\n    i = 0; j = 0;\n    while (i < n && j < m) {\n        if (a[i] <= b[j]) c[k++] = a[i++];\n        else c[k++] = b[j++];\n    }\n    while (i < n) c[k++] = a[i++];\n    while (j < m) c[k++] = b[j++];\n    for (i = 0; i < k; i++) {\n        if (i) printf(\" \");\n        printf(\"%d\", c[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c9-02",
    "chapter": "第7章 二维数组与矩阵",
    "level": 1,
    "title": "矩阵各行求和",
    "desc": "读入 n 行 m 列的矩阵，输出每一行元素的和，每行一个结果。",
    "inputDesc": "第一行 n m（1 ≤ n,m ≤ 10）；接下来 n 行，每行 m 个整数（-10^5 ≤ 元素 ≤ 10^5）",
    "outputDesc": "共 n 行，每行一个整数",
    "samples": [
      {
        "in": "2 3\n1 2 3\n4 5 6\n",
        "out": "6\n15\n"
      }
    ],
    "tests": [
      {
        "in": "2 3\n1 2 3\n4 5 6\n",
        "out": "6\n15\n"
      },
      {
        "in": "1 1\n5\n",
        "out": "5\n"
      },
      {
        "in": "3 2\n-1 -2\n0 0\n3 4\n",
        "out": "-3\n0\n7\n"
      },
      {
        "in": "1 3\n-5 0 5\n",
        "out": "0\n"
      },
      {
        "in": "2 2\n100000 100000\n-100000 -100000\n",
        "out": "200000\n-200000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j, a, sum;\n    scanf(\"%d %d\", &n, &m);\n    for (i = 0; i < n; i++) {\n        sum = 0;\n        for (j = 0; j < m; j++) {\n            scanf(\"%d\", &a);\n            sum += a;\n        }\n        printf(\"%d\\n\", sum);\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c9-05",
    "chapter": "第7章 二维数组与矩阵",
    "level": 1,
    "title": "矩阵每行的最小值",
    "desc": "读入一个 3 行 4 列的整数矩阵，输出每一行的最小值及其所在列（列号从 1 开始，若有并列最小值取第一次出现的列）。",
    "inputDesc": "3 行，每行 4 个整数（-100 ≤ 整数 ≤ 100）",
    "outputDesc": "3 行，每行格式：min=最小值,col=列号",
    "samples": [
      {
        "in": "1 2 3 4\n5 0 6 7\n9 8 -1 2\n",
        "out": "min=1,col=1\nmin=0,col=2\nmin=-1,col=3"
      }
    ],
    "tests": [
      {
        "in": "1 2 3 4\n5 0 6 7\n9 8 -1 2\n",
        "out": "min=1,col=1\nmin=0,col=2\nmin=-1,col=3"
      },
      {
        "in": "5 5 2 2\n0 0 0 0\n7 3 7 3\n",
        "out": "min=2,col=3\nmin=0,col=1\nmin=3,col=2"
      },
      {
        "in": "-1 -2 -3 -4\n-5 -6 -7 -8\n1 1 1 1\n",
        "out": "min=-4,col=4\nmin=-8,col=4\nmin=1,col=1"
      },
      {
        "in": "100 100 100 100\n-100 -100 -100 -100\n0 100 -100 0\n",
        "out": "min=100,col=1\nmin=-100,col=1\nmin=-100,col=3\n"
      },
      {
        "in": "0 0 0 0\n0 0 0 0\n0 0 0 0\n",
        "out": "min=0,col=1\nmin=0,col=1\nmin=0,col=1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int a[3][4], i, j, k;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 4; j++)\n            scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < 3; i++) {\n        k = 0;\n        for (j = 1; j < 4; j++)\n            if (a[i][j] < a[i][k]) k = j;\n        printf(\"min=%d,col=%d\\n\", a[i][k], k + 1);\n    }\n    return 0;\n}"
  },
  {
    "id": "c9-07",
    "chapter": "第7章 二维数组与矩阵",
    "level": 1,
    "title": "大于平均值的元素个数",
    "desc": "读入一个 3 行 4 列的整数矩阵，求所有元素的平均值，统计有多少个元素严格大于平均值。",
    "inputDesc": "3 行，每行 4 个整数（-1000 ≤ 整数 ≤ 1000）",
    "outputDesc": "一个整数：严格大于平均值的元素个数",
    "samples": [
      {
        "in": "1 2 3 4\n5 6 7 8\n9 10 11 12\n",
        "out": "6"
      }
    ],
    "tests": [
      {
        "in": "1 2 3 4\n5 6 7 8\n9 10 11 12\n",
        "out": "6"
      },
      {
        "in": "5 5 5 5\n5 5 5 5\n5 5 5 5\n",
        "out": "0"
      },
      {
        "in": "-1 -2 -3 -4\n-5 -6 -7 -8\n1 1 1 1\n",
        "out": "6"
      },
      {
        "in": "1000 1000 1000 1000\n1000 1000 1000 1000\n1000 1000 1000 1000\n",
        "out": "0\n"
      },
      {
        "in": "-1000 0 0 0\n0 0 0 0\n0 0 0 0\n",
        "out": "11\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int a[3][4], i, j, cnt = 0;\n    double sum = 0.0, avg;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 4; j++) {\n            scanf(\"%d\", &a[i][j]);\n            sum += a[i][j];\n        }\n    avg = sum / 12.0;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 4; j++)\n            if (a[i][j] > avg) cnt++;\n    printf(\"%d\\n\", cnt);\n    return 0;\n}"
  },
  {
    "id": "c9-01",
    "chapter": "第7章 二维数组与矩阵",
    "level": 1,
    "title": "矩阵转置",
    "desc": "读入一个 n×n 矩阵，输出它的转置（行变列、列变行）。每行数字之间一个空格。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 10）；接下来 n 行，每行 n 个整数（-10^5 ≤ 元素 ≤ 10^5）",
    "outputDesc": "转置后的 n 行，每行 n 个整数",
    "samples": [
      {
        "in": "2\n1 2\n3 4\n",
        "out": "1 3\n2 4\n"
      }
    ],
    "tests": [
      {
        "in": "2\n1 2\n3 4\n",
        "out": "1 3\n2 4\n"
      },
      {
        "in": "1\n7\n",
        "out": "7\n"
      },
      {
        "in": "3\n1 2 3\n4 5 6\n7 8 9\n",
        "out": "1 4 7\n2 5 8\n3 6 9\n"
      },
      {
        "in": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16\n",
        "out": "1 5 9 13\n2 6 10 14\n3 7 11 15\n4 8 12 16\n"
      },
      {
        "in": "3\n-1 0 2\n3 -4 5\n6 7 -8\n",
        "out": "-1 3 6\n0 -4 7\n2 5 -8\n"
      },
      {
        "in": "10\n1 2 3 4 5 6 7 8 9 10\n11 12 13 14 15 16 17 18 19 20\n21 22 23 24 25 26 27 28 29 30\n31 32 33 34 35 36 37 38 39 40\n41 42 43 44 45 46 47 48 49 50\n51 52 53 54 55 56 57 58 59 60\n61 62 63 64 65 66 67 68 69 70\n71 72 73 74 75 76 77 78 79 80\n81 82 83 84 85 86 87 88 89 90\n91 92 93 94 95 96 97 98 99 100\n",
        "out": "1 11 21 31 41 51 61 71 81 91\n2 12 22 32 42 52 62 72 82 92\n3 13 23 33 43 53 63 73 83 93\n4 14 24 34 44 54 64 74 84 94\n5 15 25 35 45 55 65 75 85 95\n6 16 26 36 46 56 66 76 86 96\n7 17 27 37 47 57 67 77 87 97\n8 18 28 38 48 58 68 78 88 98\n9 19 29 39 49 59 69 79 89 99\n10 20 30 40 50 60 70 80 90 100\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[10][10];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++)\n            scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", a[j][i]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c9-03",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "矩阵最大值与位置",
    "desc": "读入 n 行 m 列矩阵，输出最大值以及它所在的行和列（行列从 1 开始；有多个最大值时取最先出现的）。",
    "inputDesc": "第一行 n m（1 ≤ n,m ≤ 100）；接下来 n 行，每行 m 个整数（-10^9 ≤ 元素 ≤ 10^9）",
    "outputDesc": "一行三个整数：最大值 行号 列号",
    "samples": [
      {
        "in": "2 3\n1 9 2\n3 4 5\n",
        "out": "9 1 2\n"
      }
    ],
    "tests": [
      {
        "in": "2 3\n1 9 2\n3 4 5\n",
        "out": "9 1 2\n"
      },
      {
        "in": "1 1\n-7\n",
        "out": "-7 1 1\n"
      },
      {
        "in": "3 3\n1 2 3\n4 5 6\n7 8 9\n",
        "out": "9 3 3\n"
      },
      {
        "in": "1 3\n5 9 9\n",
        "out": "9 1 2\n"
      },
      {
        "in": "2 2\n-5 -5\n-5 -5\n",
        "out": "-5 1 1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j, a, max, ri = 1, rj = 1, first = 1;\n    scanf(\"%d %d\", &n, &m);\n    for (i = 1; i <= n; i++)\n        for (j = 1; j <= m; j++) {\n            scanf(\"%d\", &a);\n            if (first || a > max) { max = a; ri = i; rj = j; first = 0; }\n        }\n    printf(\"%d %d %d\\n\", max, ri, rj);\n    return 0;\n}\n"
  },
  {
    "id": "c9-06",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "下三角置 1 上三角递增",
    "desc": "读入 n（3 ≤ n ≤ 9），生成 n×n 矩阵：下三角（含对角线）元素为 1，上三角元素按行优先依次填 2, 3, 4, …，每个数占 4 列。",
    "inputDesc": "一个整数 n（3 ≤ n ≤ 9）",
    "outputDesc": "n 行，每行 n 个整数，每个占 4 列",
    "samples": [
      {
        "in": "5\n",
        "out": "   1   2   3   4   5\n   1   1   6   7   8\n   1   1   1   9  10\n   1   1   1   1  11\n   1   1   1   1   1"
      }
    ],
    "tests": [
      {
        "in": "5\n",
        "out": "   1   2   3   4   5\n   1   1   6   7   8\n   1   1   1   9  10\n   1   1   1   1  11\n   1   1   1   1   1"
      },
      {
        "in": "3\n",
        "out": "   1   2   3\n   1   1   4\n   1   1   1"
      },
      {
        "in": "9\n",
        "out": "   1   2   3   4   5   6   7   8   9\n   1   1  10  11  12  13  14  15  16\n   1   1   1  17  18  19  20  21  22\n   1   1   1   1  23  24  25  26  27\n   1   1   1   1   1  28  29  30  31\n   1   1   1   1   1   1  32  33  34\n   1   1   1   1   1   1   1  35  36\n   1   1   1   1   1   1   1   1  37\n   1   1   1   1   1   1   1   1   1"
      },
      {
        "in": "4\n",
        "out": "   1   2   3   4\n   1   1   5   6\n   1   1   1   7\n   1   1   1   1\n"
      },
      {
        "in": "8\n",
        "out": "   1   2   3   4   5   6   7   8\n   1   1   9  10  11  12  13  14\n   1   1   1  15  16  17  18  19\n   1   1   1   1  20  21  22  23\n   1   1   1   1   1  24  25  26\n   1   1   1   1   1   1  27  28\n   1   1   1   1   1   1   1  29\n   1   1   1   1   1   1   1   1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, k, a[9][9];\n    scanf(\"%d\", &n);\n    k = 2;\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            if (i >= j) a[i][j] = 1;\n            else a[i][j] = k++;\n        }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++)\n            printf(\"%4d\", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": "c19-01",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "对角线元素之和",
    "desc": "读入 n×n 矩阵，求主对角线与副对角线上所有元素之和（中心元素只算一次）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行 n 个整数（-1000 ≤ 元素 ≤ 1000）",
    "outputDesc": "和",
    "samples": [
      {
        "in": "2\n1 2\n3 4\n",
        "out": "10"
      }
    ],
    "tests": [
      {
        "in": "2\n1 2\n3 4\n",
        "out": "10"
      },
      {
        "in": "3\n1 2 3\n4 5 6\n7 8 9\n",
        "out": "25"
      },
      {
        "in": "1\n7\n",
        "out": "7"
      },
      {
        "in": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16\n",
        "out": "68\n"
      },
      {
        "in": "3\n-1 -2 -3\n-4 -5 -6\n-7 -8 -9\n",
        "out": "-25\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a, s = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &a);\n            if (i == j || i + j == n - 1) s += a;\n        }\n    printf(\"%d\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c19-05",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "矩阵周边元素之和",
    "desc": "读入 n×n 矩阵，求最外圈（第一行、最后一行、第一列、最后一列）元素之和。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 10）；接下来 n 行，每行 n 个整数（-1000 ≤ 元素 ≤ 1000）",
    "outputDesc": "和",
    "samples": [
      {
        "in": "3\n1 2 3\n4 5 6\n7 8 9\n",
        "out": "40"
      }
    ],
    "tests": [
      {
        "in": "3\n1 2 3\n4 5 6\n7 8 9\n",
        "out": "40"
      },
      {
        "in": "1\n5\n",
        "out": "5"
      },
      {
        "in": "2\n1 2\n3 4\n",
        "out": "10\n"
      },
      {
        "in": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16\n",
        "out": "102\n"
      },
      {
        "in": "3\n-1 -1 -1\n-1 -1 -1\n-1 -1 -1\n",
        "out": "-8\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[10][10], s = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++)\n            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) s += a[i][j];\n    printf(\"%d\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c19-06",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "单位矩阵判断",
    "desc": "判断一个 n×n 矩阵是不是单位矩阵（主对角线全为 1，其余全为 0）。是输出 yes，否则 no。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行 n 个整数（-1000 ≤ 元素 ≤ 1000）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "3\n1 0 0\n0 1 0\n0 0 1\n",
        "out": "yes"
      }
    ],
    "tests": [
      {
        "in": "3\n1 0 0\n0 1 0\n0 0 1\n",
        "out": "yes"
      },
      {
        "in": "2\n1 0\n0 2\n",
        "out": "no"
      },
      {
        "in": "1\n1\n",
        "out": "yes\n"
      },
      {
        "in": "1\n0\n",
        "out": "no\n"
      },
      {
        "in": "3\n1 0 0\n0 1 0\n1 0 1\n",
        "out": "no\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a, ok = 1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &a);\n            if (i == j && a != 1) ok = 0;\n            if (i != j && a != 0) ok = 0;\n        }\n    printf(ok ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c7-ex01",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "对称方阵判断",
    "desc": "读入一个 n×n 的整数方阵，判断它是否关于主对角线对称：若对任意 0 ≤ i, j < n 都有 a[i][j] == a[j][i]，则输出 yes，否则输出 no。",
    "inputDesc": "第一行一个整数 n（1 ≤ n ≤ 10）；接下来 n 行，每行 n 个整数 a[i][j]（-10^5 ≤ a[i][j] ≤ 10^5），同行数字以空格分隔。",
    "outputDesc": "一行：对称输出 yes，不对称输出 no。",
    "samples": [
      {
        "in": "3\n1 -2 3\n-2 4 0\n3 0 5\n",
        "out": "yes\n"
      }
    ],
    "tests": [
      {
        "in": "3\n1 -2 3\n-2 4 0\n3 0 5\n",
        "out": "yes\n"
      },
      {
        "in": "1\n-100000\n",
        "out": "yes\n"
      },
      {
        "in": "2\n1 2\n3 4\n",
        "out": "no\n"
      },
      {
        "in": "3\n1 2 3\n2 4 5\n6 5 7\n",
        "out": "no\n"
      },
      {
        "in": "4\n100000 100000 100000 100000\n100000 100000 100000 100000\n100000 100000 100000 100000\n100000 100000 100000 100000\n",
        "out": "yes\n"
      },
      {
        "in": "2\n-100000 100000\n100000 -100000\n",
        "out": "yes\n"
      },
      {
        "in": "3\n1 2 3\n4 5 6\n3 6 7\n",
        "out": "no\n"
      },
      {
        "in": "10\n100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000\n-100000 100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000\n-100000 -100000 100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000\n-100000 -100000 -100000 100000 -100000 -100000 -100000 -100000 -100000 -100000\n-100000 -100000 -100000 -100000 100000 -100000 -100000 -100000 -100000 -100000\n-100000 -100000 -100000 -100000 -100000 100000 -100000 -100000 -100000 -100000\n-100000 -100000 -100000 -100000 -100000 -100000 100000 -100000 -100000 -100000\n-100000 -100000 -100000 -100000 -100000 -100000 -100000 100000 -100000 -100000\n-100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000 100000 -100000\n-100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000 -100000 100000\n",
        "out": "yes\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[10][10];\n    int ok = 1;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++)\n            scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n && ok; i++)\n        for (j = i + 1; j < n; j++) {\n            if (a[i][j] != a[j][i]) {\n                ok = 0;\n                break;\n            }\n        }\n    printf(ok ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c19-03",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "蛇形数字方阵",
    "desc": "读入正整数 n，构造 n×n 的蛇形方阵并输出：从 1 开始依次填数，第 1 行从左到右，第 2 行从右到左，第 3 行从左到右……以此交替。每行数字间用一个空格分隔，行末无空格。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 10）",
    "outputDesc": "共 n 行，每行 n 个整数，空格分隔",
    "samples": [
      {
        "in": "3\n",
        "out": "1 2 3\n6 5 4\n7 8 9\n"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "1 2 3\n6 5 4\n7 8 9\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "2\n",
        "out": "1 2\n4 3\n"
      },
      {
        "in": "4\n",
        "out": "1 2 3 4\n8 7 6 5\n9 10 11 12\n16 15 14 13\n"
      },
      {
        "in": "5\n",
        "out": "1 2 3 4 5\n10 9 8 7 6\n11 12 13 14 15\n20 19 18 17 16\n21 22 23 24 25\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, cur = 1, a[12][12];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        if (i % 2 == 0) {\n            for (j = 0; j < n; j++) a[i][j] = cur++;\n        } else {\n            for (j = n - 1; j >= 0; j--) a[i][j] = cur++;\n        }\n    }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", a[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c9-04",
    "chapter": "第7章 二维数组与矩阵",
    "level": 2,
    "title": "杨辉三角前 N 行",
    "desc": "输出杨辉三角的前 N 行，每行数字之间一个空格，行末无空格。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 15）",
    "outputDesc": "共 N 行",
    "samples": [
      {
        "in": "5\n",
        "out": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n"
      }
    ],
    "tests": [
      {
        "in": "5\n",
        "out": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "3\n",
        "out": "1\n1 1\n1 2 1\n"
      },
      {
        "in": "2\n",
        "out": "1\n1 1\n"
      },
      {
        "in": "15\n",
        "out": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1\n1 6 15 20 15 6 1\n1 7 21 35 35 21 7 1\n1 8 28 56 70 56 28 8 1\n1 9 36 84 126 126 84 36 9 1\n1 10 45 120 210 252 210 120 45 10 1\n1 11 55 165 330 462 462 330 165 55 11 1\n1 12 66 220 495 792 924 792 495 220 66 12 1\n1 13 78 286 715 1287 1716 1716 1287 715 286 78 13 1\n1 14 91 364 1001 2002 3003 3432 3003 2002 1001 364 91 14 1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[15][15];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        a[i][0] = 1;\n        a[i][i] = 1;\n        for (j = 1; j < i; j++)\n            a[i][j] = a[i - 1][j - 1] + a[i - 1][j];\n    }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j <= i; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", a[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c19-04",
    "chapter": "第7章 二维数组与矩阵",
    "level": 3,
    "title": "矩阵鞍点查找",
    "desc": "读入 n 行 m 列的整数矩阵，找出它的鞍点：该元素在所在行中是最大值（允许并列），且在所在列中是最小值（允许并列）。输出第一个找到的鞍点（按行优先，行列号从 1 开始）；若不存在输出 none。",
    "inputDesc": "第一行 n m（1 ≤ n,m ≤ 10）；接下来 n 行，每行 m 个整数（-10^4 ≤ 元素 ≤ 10^4）",
    "outputDesc": "一行三个整数：行号 列号 鞍点值；若不存在输出 none",
    "samples": [
      {
        "in": "3 3\n1 7 8\n4 5 6\n7 8 9\n",
        "out": "2 3 6\n"
      }
    ],
    "tests": [
      {
        "in": "3 3\n1 7 8\n4 5 6\n7 8 9\n",
        "out": "2 3 6\n"
      },
      {
        "in": "2 2\n1 4\n3 2\n",
        "out": "none\n"
      },
      {
        "in": "1 1\n-5\n",
        "out": "1 1 -5\n"
      },
      {
        "in": "2 3\n1 2 3\n4 5 6\n",
        "out": "1 3 3\n"
      },
      {
        "in": "3 3\n-5 -2 -3\n-8 -4 -6\n-9 -1 -7\n",
        "out": "2 2 -4\n"
      },
      {
        "in": "2 2\n3 3\n3 3\n",
        "out": "1 1 3\n"
      },
      {
        "in": "2 2\n5 5\n1 6\n",
        "out": "1 2 5\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j, k, a[12][12];\n    scanf(\"%d %d\", &n, &m);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < m; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++) {\n        int rowMax = a[i][0];\n        for (j = 1; j < m; j++) if (a[i][j] > rowMax) rowMax = a[i][j];\n        for (j = 0; j < m; j++) {\n            if (a[i][j] != rowMax) continue;\n            int isColMin = 1;\n            for (k = 0; k < n; k++) {\n                if (a[k][j] < a[i][j]) { isColMin = 0; break; }\n            }\n            if (isColMin) {\n                printf(\"%d %d %d\\n\", i + 1, j + 1, a[i][j]);\n                return 0;\n            }\n        }\n    }\n    printf(\"none\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c19-02",
    "chapter": "第7章 二维数组与矩阵",
    "level": 3,
    "title": "矩阵乘法",
    "desc": "读入两个 n×n 矩阵 A、B，输出 A×B。每行数字之间一个空格。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 5）；接着 n 行 A，每行 n 个整数；再接着 n 行 B，每行 n 个整数（-100 ≤ 元素 ≤ 100）",
    "outputDesc": "n 行结果矩阵",
    "samples": [
      {
        "in": "2\n1 2\n3 4\n5 6\n7 8\n",
        "out": "19 22\n43 50"
      }
    ],
    "tests": [
      {
        "in": "2\n1 2\n3 4\n5 6\n7 8\n",
        "out": "19 22\n43 50"
      },
      {
        "in": "1\n2\n3\n",
        "out": "6"
      },
      {
        "in": "1\n-5\n3\n",
        "out": "-15\n"
      },
      {
        "in": "2\n1 0\n0 1\n2 3\n4 5\n",
        "out": "2 3\n4 5\n"
      },
      {
        "in": "2\n-1 2\n3 -4\n5 -6\n-7 8\n",
        "out": "-19 22\n43 -50\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, k, a[5][5], b[5][5], c[5][5];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf(\"%d\", &b[i][j]);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            c[i][j] = 0;\n            for (k = 0; k < n; k++) c[i][j] += a[i][k] * b[k][j];\n        }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) { if (j) printf(\" \"); printf(\"%d\", c[i][j]); }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": "c7-ex02",
    "chapter": "第7章 二维数组与矩阵",
    "level": 3,
    "title": "车间产能矩阵与瓶颈分析",
    "desc": "某工厂有 n 条生产线（编号 1..n），记录连续 m 天（编号 1..m）的日产量，构成 n×m 的整数矩阵（第 i 行第 j 列为第 i 条产线第 j 天的产量）。依次计算并输出：\n1. 第一行：n 个整数，每条产线的总产量（空格分隔）；\n2. 第二行：m 个整数，每天的全厂总产量（空格分隔）；\n3. 第三行：bottleneck=产线号 天数 最低产量，表示全矩阵产量最低的单元格；并列时按行优先取最先出现的一个，编号从 1 开始；\n4. 第四行：avg=统计期间全厂平均日产量，即全厂总产量除以 m，按 printf(\"%.1f\") 保留 1 位小数；\n5. 第五行：所有全厂日产量严格低于平均日产量的天数编号（升序、空格分隔）；判断是否低于平均日产量时使用未舍入的平均值（不使用第四行保留 1 位小数后的结果）；若没有则输出 none。",
    "inputDesc": "第一行两个整数 n 和 m（1 ≤ n, m ≤ 10）；接下来 n 行，每行 m 个整数（0 ≤ 产量 ≤ 10000），表示第 i 条产线第 j 天的产量，同行数字以空格分隔。",
    "outputDesc": "五行，按题面顺序输出；第三行最低产量为整数，第四行平均值按 printf(\"%.1f\") 保留 1 位小数，第五行按未舍入的平均值比较，没有符合条件的天数时输出 none。",
    "samples": [
      {
        "in": "3 5\n120 135 128 140 118\n98 105 110 102 108\n150 148 155 142 160\n",
        "out": "641 523 755\n368 388 393 384 386\nbottleneck=2 1 98\navg=383.8\n1\n"
      }
    ],
    "tests": [
      {
        "in": "3 5\n120 135 128 140 118\n98 105 110 102 108\n150 148 155 142 160\n",
        "out": "641 523 755\n368 388 393 384 386\nbottleneck=2 1 98\navg=383.8\n1\n"
      },
      {
        "in": "2 3\n4 2 3\n2 5 3\n",
        "out": "9 10\n6 7 6\nbottleneck=1 2 2\navg=6.3\n1 3\n"
      },
      {
        "in": "2 2\n7 7\n7 7\n",
        "out": "14 14\n14 14\nbottleneck=1 1 7\navg=14.0\nnone\n"
      },
      {
        "in": "1 1\n42\n",
        "out": "42\n42\nbottleneck=1 1 42\navg=42.0\nnone\n"
      },
      {
        "in": "3 2\n0 10\n20 0\n5 5\n",
        "out": "10 20 10\n25 15\nbottleneck=1 1 0\navg=20.0\n2\n"
      },
      {
        "in": "10 10\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 10000\n10000 10000 10000 10000 10000 10000 10000 10000 10000 0\n",
        "out": "100000 100000 100000 100000 100000 100000 100000 100000 100000 90000\n100000 100000 100000 100000 100000 100000 100000 100000 100000 90000\nbottleneck=10 10 0\navg=99000.0\n10\n"
      },
      {
        "in": "1 10\n0 1000 2000 3000 4000 5000 6000 7000 8000 9000\n",
        "out": "45000\n0 1000 2000 3000 4000 5000 6000 7000 8000 9000\nbottleneck=1 1 0\navg=4500.0\n1 2 3 4 5\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j;\n    int a[10][10];\n    long long row[10] = {0}, day[10] = {0};\n    long long total = 0;\n    int minRow = 0, minCol = 0;\n    double avg;\n    int first = 1;\n    if (scanf(\"%d %d\", &n, &m) != 2) return 0;\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < m; j++) {\n            if (scanf(\"%d\", &a[i][j]) != 1) return 0;\n            row[i] += a[i][j];\n            day[j] += a[i][j];\n            total += a[i][j];\n            if (i == 0 && j == 0) {\n                minRow = 0;\n                minCol = 0;\n            } else if (a[i][j] < a[minRow][minCol]) {\n                minRow = i;\n                minCol = j;\n            }\n        }\n    }\n    for (i = 0; i < n; i++) {\n        if (i) putchar(' ');\n        printf(\"%lld\", row[i]);\n    }\n    putchar('\\n');\n    for (j = 0; j < m; j++) {\n        if (j) putchar(' ');\n        printf(\"%lld\", day[j]);\n    }\n    putchar('\\n');\n    printf(\"bottleneck=%d %d %d\\n\", minRow + 1, minCol + 1, a[minRow][minCol]);\n    avg = (double)total / m;\n    printf(\"avg=%.1f\\n\", avg);\n    for (j = 0; j < m; j++) {\n        if (day[j] * m < total) {\n            if (!first) putchar(' ');\n            printf(\"%d\", j + 1);\n            first = 0;\n        }\n    }\n    if (first) printf(\"none\");\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c6-01",
    "chapter": "第8章 字符串与文本处理",
    "level": 1,
    "title": "求字符串长度",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串，不用 strlen，自己按字节计算长度并输出。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "长度",
    "samples": [
      {
        "in": "hello\n",
        "out": "5\n"
      }
    ],
    "tests": [
      {
        "in": "hello\n",
        "out": "5\n"
      },
      {
        "in": "a\n",
        "out": "1\n"
      },
      {
        "in": "abc123\n",
        "out": "6\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "100\n"
      },
      {
        "in": "!@#$\n",
        "out": "4\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i = 0;\n    scanf(\"%s\", s);\n    while (s[i] != '\\0') i++;\n    printf(\"%d\\n\", i);\n    return 0;\n}\n"
  },
  {
    "id": "c6-02",
    "chapter": "第8章 字符串与文本处理",
    "level": 1,
    "title": "统计字母个数",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串，统计其中英文字母的个数。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "字母个数",
    "samples": [
      {
        "in": "ab12c\n",
        "out": "3\n"
      }
    ],
    "tests": [
      {
        "in": "ab12c\n",
        "out": "3\n"
      },
      {
        "in": "123\n",
        "out": "0\n"
      },
      {
        "in": "Zz\n",
        "out": "2\n"
      },
      {
        "in": "ABCdef123\n",
        "out": "6\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "100\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i, c = 0;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++)\n        if ((s[i] >= 'a' && s[i] <= 'z') || (s[i] >= 'A' && s[i] <= 'Z')) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c14-06",
    "chapter": "第8章 字符串与文本处理",
    "level": 1,
    "title": "统计元音字母",
    "desc": "统计一个不含任何空白字符的 ASCII 字符串中元音字母（a e i o u，不分大小写）的个数。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "元音个数",
    "samples": [
      {
        "in": "education\n",
        "out": "5"
      }
    ],
    "tests": [
      {
        "in": "education\n",
        "out": "5"
      },
      {
        "in": "xyz\n",
        "out": "0"
      },
      {
        "in": "AEIOU\n",
        "out": "5"
      },
      {
        "in": "aEiOu\n",
        "out": "5\n"
      },
      {
        "in": "aeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiou\n",
        "out": "100\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i, c = 0;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) {\n        char ch = s[i];\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' ||\n            ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') c++;\n    }\n    printf(\"%d\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c14-01",
    "chapter": "第8章 字符串与文本处理",
    "level": 1,
    "title": "大小写互换",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串，把大写字母改成小写、小写改成大写后输出。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "转换后的字符串",
    "samples": [
      {
        "in": "Hello\n",
        "out": "hELLO"
      }
    ],
    "tests": [
      {
        "in": "Hello\n",
        "out": "hELLO"
      },
      {
        "in": "ABC123xyz\n",
        "out": "abc123XYZ"
      },
      {
        "in": "a\n",
        "out": "A\n"
      },
      {
        "in": "Z\n",
        "out": "z\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) {\n        if (s[i] >= 'a' && s[i] <= 'z') s[i] = s[i] - 'a' + 'A';\n        else if (s[i] >= 'A' && s[i] <= 'Z') s[i] = s[i] - 'A' + 'a';\n    }\n    printf(\"%s\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c14-04",
    "chapter": "第8章 字符串与文本处理",
    "level": 1,
    "title": "字符替换",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串，把其中所有小写字母 a 替换成 * 后输出。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "替换后的字符串",
    "samples": [
      {
        "in": "banana\n",
        "out": "b*n*n*"
      }
    ],
    "tests": [
      {
        "in": "banana\n",
        "out": "b*n*n*"
      },
      {
        "in": "xyz\n",
        "out": "xyz"
      },
      {
        "in": "a\n",
        "out": "*\n"
      },
      {
        "in": "A\n",
        "out": "A\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "****************************************************************************************************\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) if (s[i] == 'a') s[i] = '*';\n    printf(\"%s\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c6-03",
    "chapter": "第8章 字符串与文本处理",
    "level": 1,
    "title": "字符串反转",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串，输出反转后的字符串。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "反转后的字符串",
    "samples": [
      {
        "in": "abc\n",
        "out": "cba\n"
      }
    ],
    "tests": [
      {
        "in": "abc\n",
        "out": "cba\n"
      },
      {
        "in": "a\n",
        "out": "a\n"
      },
      {
        "in": "12345\n",
        "out": "54321\n"
      },
      {
        "in": "abcd\n",
        "out": "dcba\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab\n",
        "out": "baaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char s[101];\n    int i, n;\n    scanf(\"%s\", s);\n    n = (int)strlen(s);\n    for (i = n - 1; i >= 0; i--) putchar(s[i]);\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c6-04",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "回文判断",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串，判断是否为回文。是输出 yes，否则 no。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "abcba\n",
        "out": "yes\n"
      },
      {
        "in": "abc\n",
        "out": "no\n"
      }
    ],
    "tests": [
      {
        "in": "abcba\n",
        "out": "yes\n"
      },
      {
        "in": "abc\n",
        "out": "no\n"
      },
      {
        "in": "a\n",
        "out": "yes\n"
      },
      {
        "in": "abba\n",
        "out": "yes\n"
      },
      {
        "in": "abccba\n",
        "out": "yes\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char s[101];\n    int i, n, ok = 1;\n    scanf(\"%s\", s);\n    n = (int)strlen(s);\n    for (i = 0; i < n / 2; i++)\n        if (s[i] != s[n - 1 - i]) { ok = 0; break; }\n    printf(ok ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c14-03",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "删除指定字符",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串和一个字符，删除字符串中所有该字符后输出；若全部字符都被删除，则输出一个空行。",
    "inputDesc": "第一行一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）；第二行一个非空白 ASCII 字符",
    "outputDesc": "删除后的字符串",
    "samples": [
      {
        "in": "hello\nl\n",
        "out": "heo"
      }
    ],
    "tests": [
      {
        "in": "hello\nl\n",
        "out": "heo"
      },
      {
        "in": "aaaa\nb\n",
        "out": "aaaa"
      },
      {
        "in": "a\na\n",
        "out": "\n"
      },
      {
        "in": "abc\nc\n",
        "out": "ab\n"
      },
      {
        "in": "abc\nz\n",
        "out": "abc\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101], c;\n    int i;\n    scanf(\"%s\", s);\n    scanf(\" %c\", &c);\n    for (i = 0; s[i] != '\\0'; i++)\n        if (s[i] != c) putchar(s[i]);\n    putchar('\\n');\n    return 0;\n}"
  },
  {
    "id": "c8-ex01",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "查找字符出现次数与全部位置",
    "desc": "读入一行 ASCII 字符串 s 和一个目标字符 ch，统计 ch 在 s 中出现的总次数，并按升序输出所有出现位置的下标（从 0 开始）。行尾的 LF 或 CRLF 不属于字符串内容；目标字符可能是空格或标点。",
    "inputDesc": "第一行一个 ASCII 字符串（长度 1~100 字节，可含空格；仅去掉行尾的 LF 或 CRLF）；第二行一个非换行 ASCII 字符 ch。",
    "outputDesc": "第一行输出 ch 出现的总次数；第二行按升序输出所有 0-based 下标（空格分隔）；若出现次数为 0，第二行输出 none。",
    "samples": [
      {
        "in": "hello world\nl\n",
        "out": "3\n2 3 9\n"
      }
    ],
    "tests": [
      {
        "in": "hello world\nl\n",
        "out": "3\n2 3 9\n"
      },
      {
        "in": "a b\n \n",
        "out": "1\n1\n"
      },
      {
        "in": "a,b,,c\n,\n",
        "out": "3\n1 3 4\n"
      },
      {
        "in": "abcdef\nz\n",
        "out": "0\nnone\n"
      },
      {
        "in": "banana\r\na\r\n",
        "out": "3\n1 3 5\n"
      },
      {
        "in": "x\nx\n",
        "out": "1\n0\n"
      },
      {
        "in": "x\ny\n",
        "out": "0\nnone\n"
      },
      {
        "in": "ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab ab z\na\n",
        "out": "33\n0 3 6 9 12 15 18 21 24 27 30 33 36 39 42 45 48 51 54 57 60 63 66 69 72 75 78 81 84 87 90 93 96\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char s[128];\n    char t[16];\n    char ch;\n    int pos[128];\n    int i, len, cnt = 0;\n    if (fgets(s, sizeof s, stdin) == NULL) return 0;\n    if (fgets(t, sizeof t, stdin) == NULL) return 0;\n    len = (int)strlen(s);\n    while (len > 0 && (s[len - 1] == '\\n' || s[len - 1] == '\\r')) {\n        s[len - 1] = '\\0';\n        len--;\n    }\n    ch = t[0];\n    for (i = 0; i < len; i++) {\n        if (s[i] == ch) {\n            pos[cnt] = i;\n            cnt++;\n        }\n    }\n    printf(\"%d\\n\", cnt);\n    if (cnt == 0) {\n        printf(\"none\\n\");\n    } else {\n        for (i = 0; i < cnt; i++) {\n            if (i) putchar(' ');\n            printf(\"%d\", pos[i]);\n        }\n        putchar('\\n');\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c8-ex02",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "提取字符串奇数位字符",
    "desc": "读入一行 ASCII 字符串 s，编写函数提取其中第 1、3、5、… 位字符（即从 0 开始的下标为偶数 0、2、4、… 的字符），按原顺序组成新字符串并输出。行尾的 LF 或 CRLF 不属于字符串内容。例如 \"This Is a c Program\" 提取后为 \"Ti sacPorm\"。",
    "inputDesc": "一行 ASCII 字符串（长度 1~100 字节，可含空格；仅去掉行尾的 LF 或 CRLF，行首与行中空格均保留）。",
    "outputDesc": "一行：提取得到的新字符串（保持原字符和空格）。",
    "samples": [
      {
        "in": "This Is a c Program\n",
        "out": "Ti sacPorm\n"
      }
    ],
    "tests": [
      {
        "in": "This Is a c Program\n",
        "out": "Ti sacPorm\n"
      },
      {
        "in": "A\n",
        "out": "A\n"
      },
      {
        "in": "     \n",
        "out": "   \n"
      },
      {
        "in": "abcdef\r\n",
        "out": "ace\n"
      },
      {
        "in": "123456\n",
        "out": "135\n"
      },
      {
        "in": " a  b \n",
        "out": "  b\n"
      },
      {
        "in": "!a#b$c%d\n",
        "out": "!#$%\n"
      },
      {
        "in": "0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789\n",
        "out": "02468024680246802468024680246802468024680246802468\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nvoid extract_positions(const char *src, char *dst)\n{\n    int i, k = 0;\n    for (i = 0; src[i] != '\\0'; i++) {\n        if (i % 2 == 0) {\n            dst[k] = src[i];\n            k++;\n        }\n    }\n    dst[k] = '\\0';\n}\n\nint main(void)\n{\n    char s[128];\n    char out[128];\n    int len;\n    if (fgets(s, sizeof s, stdin) == NULL) return 0;\n    len = (int)strlen(s);\n    while (len > 0 && (s[len - 1] == '\\n' || s[len - 1] == '\\r')) {\n        s[len - 1] = '\\0';\n        len--;\n    }\n    extract_positions(s, out);\n    puts(out);\n    return 0;\n}\n"
  },
  {
    "id": "c14-05",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "字符串拼接",
    "desc": "读入两个不含任何空白字符的 ASCII 字符串，把它们按字节连接成一个后输出（不要用 strcat；目标数组至少 201 字节并补结束符）。",
    "inputDesc": "两行，各一个不含任何空白字符的 ASCII 字符串（长度均为 1~100 字节）",
    "outputDesc": "连接后的字符串",
    "samples": [
      {
        "in": "abc\ndef\n",
        "out": "abcdef"
      }
    ],
    "tests": [
      {
        "in": "abc\ndef\n",
        "out": "abcdef"
      },
      {
        "in": "x\ny\n",
        "out": "xy"
      },
      {
        "in": "a\nb\n",
        "out": "ab\n"
      },
      {
        "in": "abc\nabc\n",
        "out": "abcabc\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\nbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n",
        "out": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char a[101], b[101], c[202];\n    int i = 0, j = 0;\n    scanf(\"%s\", a);\n    scanf(\"%s\", b);\n    while (a[i] != '\\0') { c[i] = a[i]; i++; }\n    while (b[j] != '\\0') c[i++] = b[j++];\n    c[i] = '\\0';\n    printf(\"%s\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c14-08",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "数字字符串转整数",
    "desc": "读入一个只由数字字符组成的 ASCII 字符串（长度 1~8 字节，可能含前导 0），把它转换成一个十进制整数输出（不输出前导 0）。",
    "inputDesc": "一个数字字符串（长度 1~8 字节）",
    "outputDesc": "转换后的整数",
    "samples": [
      {
        "in": "12345\n",
        "out": "12345"
      }
    ],
    "tests": [
      {
        "in": "12345\n",
        "out": "12345"
      },
      {
        "in": "0007\n",
        "out": "7"
      },
      {
        "in": "0\n",
        "out": "0"
      },
      {
        "in": "98765432\n",
        "out": "98765432"
      },
      {
        "in": "00000000\n",
        "out": "0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[16];\n    int i;\n    long n = 0;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++)\n        n = n * 10 + (s[i] - '0');\n    printf(\"%ld\\n\", n);\n    return 0;\n}"
  },
  {
    "id": "c14-09",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "统计四类字符个数",
    "desc": "读入一行 ASCII 字符串（长度 1~127 字节，可含空格；行尾 LF/CRLF 不计入字符），分别统计大写字母、小写字母、数字字符和其他字符的个数（空格算「其他」），按格式输出。",
    "inputDesc": "一行 ASCII 字符串（长度 1~127 字节，可含空格；行尾 LF 或 CRLF 不属于字符串内容）",
    "outputDesc": "一行：upper=大写个数,lower=小写个数,digit=数字个数,other=其他个数",
    "samples": [
      {
        "in": "Hello World 123!\n",
        "out": "upper=2,lower=8,digit=3,other=3"
      }
    ],
    "tests": [
      {
        "in": "Hello World 123!\n",
        "out": "upper=2,lower=8,digit=3,other=3"
      },
      {
        "in": "ABC xyz 789 ?\n",
        "out": "upper=3,lower=3,digit=3,other=4"
      },
      {
        "in": "!!!\n",
        "out": "upper=0,lower=0,digit=0,other=3"
      },
      {
        "in": " \t\n",
        "out": "upper=0,lower=0,digit=0,other=2\n"
      },
      {
        "in": "Ab1!\r\n",
        "out": "upper=1,lower=1,digit=1,other=1\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "upper=0,lower=127,digit=0,other=0\n"
      },
      {
        "in": "                                                                                                                               \n",
        "out": "upper=0,lower=0,digit=0,other=127\n"
      },
      {
        "in": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA\r\n",
        "out": "upper=127,lower=0,digit=0,other=0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[130];\n    int i, up = 0, lo = 0, di = 0, ot = 0;\n    if (fgets(s, sizeof s, stdin) == NULL) s[0] = '\\0';\n    for (i = 0; s[i] != '\\0' && s[i] != '\\n' && s[i] != '\\r'; i++) {\n        if (s[i] >= 'A' && s[i] <= 'Z') up++;\n        else if (s[i] >= 'a' && s[i] <= 'z') lo++;\n        else if (s[i] >= '0' && s[i] <= '9') di++;\n        else ot++;\n    }\n    printf(\"upper=%d,lower=%d,digit=%d,other=%d\\n\", up, lo, di, ot);\n    return 0;\n}\n"
  },
  {
    "id": "c14-10",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "正序接逆序",
    "desc": "读入一个不含任何空白字符的 ASCII 字符串 s（长度 1~63 字节），构造字符串 t（至少 127 字节并补结束符）：先放 s 的正序，再放 s 的逆序，输出 t。",
    "inputDesc": "一个不含任何空白字符的 ASCII 字符串（长度 1~63 字节）",
    "outputDesc": "正序接逆序后的字符串",
    "samples": [
      {
        "in": "abc\n",
        "out": "abccba"
      }
    ],
    "tests": [
      {
        "in": "abc\n",
        "out": "abccba"
      },
      {
        "in": "a\n",
        "out": "aa"
      },
      {
        "in": "123456789\n",
        "out": "123456789987654321"
      },
      {
        "in": "ab\n",
        "out": "abba\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char s[64], t[128];\n    int i, len;\n    scanf(\"%s\", s);\n    len = strlen(s);\n    for (i = 0; i < len; i++) t[i] = s[i];\n    for (i = 0; i < len; i++) t[len + i] = s[len - 1 - i];\n    t[2 * len] = '\\0';\n    printf(\"%s\\n\", t);\n    return 0;\n}"
  },
  {
    "id": "c8-ex03",
    "chapter": "第8章 字符串与文本处理",
    "level": 2,
    "title": "大整数高精度加法",
    "desc": "读入两个非负大整数 A 和 B，用数组模拟竖式加法与进位，计算并输出 A + B。",
    "inputDesc": "两行，每行一个非负大整数（仅含数字字符，长度 1~200；可为 0 或单个 0 表示，不含多余前导零）。",
    "outputDesc": "一行：A + B 的十进制表示（不含前导零；结果为 0 时输出 0）。",
    "samples": [
      {
        "in": "12345\n67890\n",
        "out": "80235\n"
      }
    ],
    "tests": [
      {
        "in": "12345\n67890\n",
        "out": "80235\n"
      },
      {
        "in": "0\n0\n",
        "out": "0\n"
      },
      {
        "in": "999999999999999999999\n1\n",
        "out": "1000000000000000000000\n"
      },
      {
        "in": "12345678901234567890123456789012345678901234567890\n0\n",
        "out": "12345678901234567890123456789012345678901234567890\n"
      },
      {
        "in": "99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999\n1\n",
        "out": "100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000\n"
      },
      {
        "in": "99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999\n99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999\n",
        "out": "199999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999998\n"
      },
      {
        "in": "10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000\n999\n",
        "out": "10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000999\n"
      },
      {
        "in": "5\n7\n",
        "out": "12\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char a[220], b[220];\n    int da[220], db[220], res[230];\n    int la, lb, i, k, carry = 0;\n    if (fgets(a, sizeof a, stdin) == NULL) return 0;\n    if (fgets(b, sizeof b, stdin) == NULL) return 0;\n    la = (int)strlen(a);\n    while (la > 0 && (a[la - 1] == '\\n' || a[la - 1] == '\\r')) a[--la] = '\\0';\n    lb = (int)strlen(b);\n    while (lb > 0 && (b[lb - 1] == '\\n' || b[lb - 1] == '\\r')) b[--lb] = '\\0';\n    for (i = 0; i < la; i++) da[i] = a[la - 1 - i] - '0';\n    for (i = 0; i < lb; i++) db[i] = b[lb - 1 - i] - '0';\n    k = 0;\n    i = 0;\n    while (i < la || i < lb || carry != 0) {\n        int sum = carry;\n        if (i < la) sum += da[i];\n        if (i < lb) sum += db[i];\n        res[k] = sum % 10;\n        k++;\n        carry = sum / 10;\n        i++;\n    }\n    while (k > 1 && res[k - 1] == 0) k--;\n    for (i = k - 1; i >= 0; i--) printf(\"%d\", res[i]);\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c14-02",
    "chapter": "第8章 字符串与文本处理",
    "level": 3,
    "title": "统计单词个数",
    "desc": "读入一行 ASCII 文本，统计其中由连续非空白字符组成的单词个数；空格和制表符均视为分隔符，空行输出 0。",
    "inputDesc": "一行 ASCII 文本（长度 0~200 字节，可含空格和制表符）",
    "outputDesc": "单词个数",
    "samples": [
      {
        "in": "hello world foo\n",
        "out": "3"
      }
    ],
    "tests": [
      {
        "in": "hello world foo\n",
        "out": "3"
      },
      {
        "in": "one\n",
        "out": "1"
      },
      {
        "in": "   spaced   out  \n",
        "out": "2"
      },
      {
        "in": " \t  \n",
        "out": "0\n"
      },
      {
        "in": "\r\n",
        "out": "0\n"
      },
      {
        "in": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n",
        "out": "1\n"
      },
      {
        "in": "\n",
        "out": "0\n"
      },
      {
        "in": "     \n",
        "out": "0\n"
      },
      {
        "in": "a\t\tb\tc\n",
        "out": "3\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char line[201];\n    int i, count = 0, inword = 0;\n    if (fgets(line, sizeof(line), stdin) == NULL) {\n        printf(\"0\\n\");\n        return 0;\n    }\n    for (i = 0; line[i] != '\\0'; i++) {\n        if (line[i] == ' ' || line[i] == '\\n' || line[i] == '\\t' || line[i] == '\\r') inword = 0;\n        else if (!inword) { inword = 1; count++; }\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}\n"
  },
  {
    "id": "c14-07",
    "chapter": "第8章 字符串与文本处理",
    "level": 3,
    "title": "首字母大写",
    "desc": "读入一行仅含英文字母和空格的 ASCII 英文，把每个单词的首字母改成大写、其余字母改成小写后输出；连续字母构成单词，原有空格数量及位置保持不变。",
    "inputDesc": "一行 ASCII 英文（长度 1~200 字节，仅含英文字母和空格）",
    "outputDesc": "转换后的文本",
    "samples": [
      {
        "in": "hello world\n",
        "out": "Hello World"
      }
    ],
    "tests": [
      {
        "in": "hello world\n",
        "out": "Hello World"
      },
      {
        "in": "c LANGUAGE\n",
        "out": "C Language"
      },
      {
        "in": "  hello   WORLD\n",
        "out": "  Hello   World\n"
      },
      {
        "in": "ALL UPPER CASE",
        "out": "All Upper Case\n"
      },
      {
        "in": "hello\r\n",
        "out": "Hello\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char line[201];\n    int i, newword = 1;\n    if (fgets(line, sizeof(line), stdin) == NULL) return 0;\n    for (i = 0; line[i] != '\\0'; i++) {\n        char ch = line[i];\n        if (ch == '\\r') continue;\n        if (ch == ' ' || ch == '\\n') { newword = 1; putchar(ch == '\\n' ? '\\n' : ' '); continue; }\n        if (newword) {\n            if (ch >= 'a' && ch <= 'z') ch = ch - 'a' + 'A';\n            newword = 0;\n        } else if (ch >= 'A' && ch <= 'Z') ch = ch - 'A' + 'a';\n        putchar(ch);\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c8-ex04",
    "chapter": "第8章 字符串与文本处理",
    "level": 3,
    "title": "大整数高精度乘法",
    "desc": "读入两个非负大整数 A 和 B，用数组模拟手算乘法与统一进位，计算并输出 A × B。",
    "inputDesc": "两行，每行一个非负大整数（仅含数字字符，长度 1~100；可为 0，不含多余前导零）。",
    "outputDesc": "一行：A × B 的十进制表示（不含前导零；结果为 0 时输出 0）。",
    "samples": [
      {
        "in": "12345\n67890\n",
        "out": "838102050\n"
      }
    ],
    "tests": [
      {
        "in": "12345\n67890\n",
        "out": "838102050\n"
      },
      {
        "in": "12345678901234567890\n0\n",
        "out": "0\n"
      },
      {
        "in": "0\n0\n",
        "out": "0\n"
      },
      {
        "in": "99999999999999999999\n99999999999999999999\n",
        "out": "9999999999999999999800000000000000000001\n"
      },
      {
        "in": "9\n9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999\n",
        "out": "89999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999991\n"
      },
      {
        "in": "9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999\n9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999\n",
        "out": "99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999980000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001\n"
      },
      {
        "in": "10000000000000000000\n10000000000000000000\n",
        "out": "100000000000000000000000000000000000000\n"
      },
      {
        "in": "123456789\n987654321\n",
        "out": "121932631112635269\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char sa[120], sb[120];\n    int a[120], b[120], c[230];\n    int la, lb, i, j, k, len;\n    if (fgets(sa, sizeof sa, stdin) == NULL) return 0;\n    if (fgets(sb, sizeof sb, stdin) == NULL) return 0;\n    la = (int)strlen(sa);\n    while (la > 0 && (sa[la - 1] == '\\n' || sa[la - 1] == '\\r')) sa[--la] = '\\0';\n    lb = (int)strlen(sb);\n    while (lb > 0 && (sb[lb - 1] == '\\n' || sb[lb - 1] == '\\r')) sb[--lb] = '\\0';\n    for (i = 0; i < la; i++) a[i] = sa[la - 1 - i] - '0';\n    for (i = 0; i < lb; i++) b[i] = sb[lb - 1 - i] - '0';\n    for (k = 0; k < la + lb + 2; k++) c[k] = 0;\n    for (i = 0; i < la; i++) {\n        for (j = 0; j < lb; j++) {\n            c[i + j] += a[i] * b[j];\n        }\n    }\n    len = la + lb + 1;\n    for (k = 0; k < len; k++) {\n        if (c[k] >= 10) {\n            c[k + 1] += c[k] / 10;\n            c[k] %= 10;\n        }\n    }\n    while (len > 1 && c[len - 1] == 0) len--;\n    for (i = len - 1; i >= 0; i--) printf(\"%d\", c[i]);\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c8-ex05",
    "chapter": "第8章 字符串与文本处理",
    "level": 3,
    "title": "逗号分隔记录解析与校验",
    "desc": "模拟会员登记系统，逐行读入 ASCII 记录，遇单独一行 q 或 EOF 结束，最多保留 5 条合法记录。合法记录必须严格为 name,age,gender：\n1. 整行恰好包含 2 个逗号，分成三段且三段均非空；\n2. name 仅含英文字母或数字，长度 1~15，且不能与已登记姓名重复（区分大小写）；\n3. age 仅含数字字符、不允许前导零，且十进制值满足 10 ≤ age ≤ 30（即合法写法为 10~30 的两位数字）；\n4. gender 必须恰好为单个字符 M 或 F。\n不合法或重复的记录静默忽略，不输出任何提示；登记满 5 条后停止继续登记。最后按登记顺序输出，若无合法记录则输出 empty。",
    "inputDesc": "多行 ASCII 文本，每行长度 1~60 字节（不含行尾 LF/CRLF）；单独一行 q 表示结束（行尾 CRLF 会先去掉），也可由 EOF 结束。",
    "outputDesc": "若没有合法记录，输出一行 empty；否则按登记顺序每行输出 [序号] name age gender，序号从 0 开始，例如 [0] Alice 20 F。",
    "samples": [
      {
        "in": "Alice,20,F\nBob,25,M\nAlice,22,M\nbadline\nCarol,31,F\nDave,010,M\nEve,18,F\nq\n",
        "out": "[0] Alice 20 F\n[1] Bob 25 M\n[2] Eve 18 F\n"
      }
    ],
    "tests": [
      {
        "in": "Alice,20,F\nBob,25,M\nAlice,22,M\nbadline\nCarol,31,F\nDave,010,M\nEve,18,F\nq\n",
        "out": "[0] Alice 20 F\n[1] Bob 25 M\n[2] Eve 18 F\n"
      },
      {
        "in": "P1,10,M\nP2,11,F\nP3,12,M\nP4,13,F\nP5,14,M\nP6,15,F\n",
        "out": "[0] P1 10 M\n[1] P2 11 F\n[2] P3 12 M\n[3] P4 13 F\n[4] P5 14 M\n"
      },
      {
        "in": "Ann,19,F\nq\nBen,20,M\n",
        "out": "[0] Ann 19 F\n"
      },
      {
        "in": "NoComma\nA,10\nA,10,F,extra\nA,,F\n,20,F\nA,20,\n",
        "out": "empty\n"
      },
      {
        "in": "A,9,F\nB,31,M\nC,2a,F\nD,010,M\nE,999999999999999999999,F\nF,10,M\nG,30,F\n",
        "out": "[0] F 10 M\n[1] G 30 F\n"
      },
      {
        "in": "A,20,X\nB,20,f\nC,20,MF\nD,20,\nE,20,F\nF,20,M\n",
        "out": "[0] E 20 F\n[1] F 20 M\n"
      },
      {
        "in": "A1,15,M\nAnn,20,F\nann,21,M\nAnn,22,M\nBad_Name,23,F\nNameWith16CharsX,24,M\nA B,25,F\n123456789012345,26,F\n1234567890123456,27,M\n",
        "out": "[0] A1 15 M\n[1] Ann 20 F\n[2] ann 21 M\n[3] 123456789012345 26 F\n"
      },
      {
        "in": "",
        "out": "empty\n"
      },
      {
        "in": "Zoe,19,F\r\nMax,30,M",
        "out": "[0] Zoe 19 F\n[1] Max 30 M\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint valid_name(const char *s, int len)\n{\n    int i;\n    if (len < 1 || len > 15) return 0;\n    for (i = 0; i < len; i++) {\n        char c = s[i];\n        if (!((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9'))) return 0;\n    }\n    return 1;\n}\n\nint main(void)\n{\n    char line[128];\n    char names[5][16];\n    int ages[5];\n    char genders[5];\n    int cnt = 0;\n    int outi;\n    while (cnt < 5 && fgets(line, sizeof line, stdin) != NULL) {\n        int len, p1 = -1, p2 = -1, commas = 0, i;\n        len = (int)strlen(line);\n        while (len > 0 && (line[len - 1] == '\\n' || line[len - 1] == '\\r')) {\n            line[len - 1] = '\\0';\n            len--;\n        }\n        if (strcmp(line, \"q\") == 0) break;\n        for (i = 0; i < len; i++) {\n            if (line[i] == ',') {\n                if (commas == 0) p1 = i;\n                else if (commas == 1) p2 = i;\n                commas++;\n            }\n        }\n        if (commas != 2) continue;\n        if (p1 <= 0 || p2 <= p1 + 1 || p2 + 1 >= len) continue;\n        {\n            int nameLen = p1;\n            int ageLen = p2 - p1 - 1;\n            int genLen = len - p2 - 1;\n            int age, dup = 0, k;\n            char g;\n            if (!valid_name(line, nameLen)) continue;\n            if (ageLen != 2) continue;\n            if (line[p1 + 1] < '1' || line[p1 + 1] > '9') continue;\n            if (line[p1 + 2] < '0' || line[p1 + 2] > '9') continue;\n            age = (line[p1 + 1] - '0') * 10 + (line[p1 + 2] - '0');\n            if (age < 10 || age > 30) continue;\n            if (genLen != 1) continue;\n            g = line[p2 + 1];\n            if (g != 'M' && g != 'F') continue;\n            for (k = 0; k < cnt; k++) {\n                if ((int)strlen(names[k]) == nameLen &&\n                    strncmp(names[k], line, (size_t)nameLen) == 0) {\n                    dup = 1;\n                    break;\n                }\n            }\n            if (dup) continue;\n            for (k = 0; k < nameLen; k++) names[cnt][k] = line[k];\n            names[cnt][nameLen] = '\\0';\n            ages[cnt] = age;\n            genders[cnt] = g;\n            cnt++;\n        }\n    }\n    if (cnt == 0) {\n        printf(\"empty\\n\");\n    } else {\n        for (outi = 0; outi < cnt; outi++) {\n            printf(\"[%d] %s %d %c\\n\", outi, names[outi], ages[outi], genders[outi]);\n        }\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c5-01",
    "chapter": "第9章 函数与递归思想",
    "level": 1,
    "title": "素数判断",
    "desc": "写一个函数判断正整数是否为素数。是输出 yes，否则 no。1 不是素数。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 100000）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "17\n",
        "out": "yes\n"
      },
      {
        "in": "18\n",
        "out": "no\n"
      }
    ],
    "tests": [
      {
        "in": "17\n",
        "out": "yes\n"
      },
      {
        "in": "18\n",
        "out": "no\n"
      },
      {
        "in": "1\n",
        "out": "no\n"
      },
      {
        "in": "2\n",
        "out": "yes\n"
      },
      {
        "in": "99991\n",
        "out": "yes\n"
      },
      {
        "in": "4\n",
        "out": "no\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint is_prime(int n)\n{\n    int i;\n    if (n < 2) return 0;\n    for (i = 2; i * i <= n; i++)\n        if (n % i == 0) return 0;\n    return 1;\n}\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    printf(is_prime(n) ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c9-ex01",
    "chapter": "第9章 函数与递归思想",
    "level": 1,
    "title": "区间非素数之和（函数封装）",
    "desc": "编写辅助函数 isPrime(int x) 判断正整数 x 是否为素数（1 不是素数，2 是素数）。读入两个正整数 m 和 n（允许 m > n，先交换使 m ≤ n），计算并输出闭区间 [m, n] 内所有非素数之和（1 需计入）。",
    "inputDesc": "一行两个正整数 m 和 n（1 ≤ m, n ≤ 10000，不保证 m ≤ n），以空格分隔。",
    "outputDesc": "一个整数：闭区间 [min(m, n), max(m, n)] 内所有非素数之和（使用 64 位整数输出）。",
    "samples": [
      {
        "in": "2 20\n",
        "out": "132\n"
      }
    ],
    "tests": [
      {
        "in": "2 20\n",
        "out": "132\n"
      },
      {
        "in": "20 2\n",
        "out": "132\n"
      },
      {
        "in": "1 4\n",
        "out": "5\n"
      },
      {
        "in": "2 3\n",
        "out": "0\n"
      },
      {
        "in": "4 4\n",
        "out": "4\n"
      },
      {
        "in": "7 7\n",
        "out": "0\n"
      },
      {
        "in": "1 10000\n",
        "out": "44268604\n"
      },
      {
        "in": "10000 1\n",
        "out": "44268604\n"
      },
      {
        "in": "1 1\n",
        "out": "1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint isPrime(int x)\n{\n    int i;\n    if (x < 2) return 0;\n    for (i = 2; 1LL * i * i <= x; i++) {\n        if (x % i == 0) return 0;\n    }\n    return 1;\n}\n\nint main(void)\n{\n    int m, n, i, t;\n    long long sum = 0;\n    if (scanf(\"%d %d\", &m, &n) != 2) return 0;\n    if (m > n) {\n        t = m;\n        m = n;\n        n = t;\n    }\n    for (i = m; i <= n; i++) {\n        if (!isPrime(i)) sum += i;\n    }\n    printf(\"%lld\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c5-02",
    "chapter": "第9章 函数与递归思想",
    "level": 1,
    "title": "最大公约数",
    "desc": "写一个函数求两个正整数的最大公约数并输出。",
    "inputDesc": "一行两个正整数 a、b（1 ≤ a,b ≤ 10^6）",
    "outputDesc": "最大公约数",
    "samples": [
      {
        "in": "12 18\n",
        "out": "6\n"
      }
    ],
    "tests": [
      {
        "in": "12 18\n",
        "out": "6\n"
      },
      {
        "in": "7 13\n",
        "out": "1\n"
      },
      {
        "in": "100 10\n",
        "out": "10\n"
      },
      {
        "in": "1000000 999999\n",
        "out": "1\n"
      },
      {
        "in": "1 1\n",
        "out": "1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint gcd(int a, int b)\n{\n    while (b != 0) {\n        int t = a % b;\n        a = b;\n        b = t;\n    }\n    return a;\n}\n\nint main(void)\n{\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", gcd(a, b));\n    return 0;\n}\n"
  },
  {
    "id": "c5-03",
    "chapter": "第9章 函数与递归思想",
    "level": 1,
    "title": "斐波那契数列",
    "desc": "写一个函数，用迭代（循环）实现求斐波那契数列第 N 项（前两项为 1，1）。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 40）",
    "outputDesc": "第 N 项的值",
    "samples": [
      {
        "in": "10\n",
        "out": "55\n"
      }
    ],
    "tests": [
      {
        "in": "10\n",
        "out": "55\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "2\n",
        "out": "1\n"
      },
      {
        "in": "20\n",
        "out": "6765\n"
      },
      {
        "in": "40\n",
        "out": "102334155\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint fib(int n)\n{\n    int i, a = 1, b = 1, t;\n    if (n <= 2) return 1;\n    for (i = 3; i <= n; i++) {\n        t = a + b;\n        a = b;\n        b = t;\n    }\n    return b;\n}\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", fib(n));\n    return 0;\n}\n"
  },
  {
    "id": "c12-04",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "递归正序拆分各位数字",
    "desc": "读入一个非负整数 n，写一个递归函数按从高位到低位的顺序逐行输出它的每一位数字（体会递归“先深入再回溯输出”的执行顺序）。",
    "inputDesc": "一个非负整数 n（0 ≤ n ≤ 10^9）",
    "outputDesc": "从高位到低位，每位数字占一行",
    "samples": [
      {
        "in": "1024\n",
        "out": "1\n0\n2\n4\n"
      }
    ],
    "tests": [
      {
        "in": "1024\n",
        "out": "1\n0\n2\n4\n"
      },
      {
        "in": "0\n",
        "out": "0\n"
      },
      {
        "in": "7\n",
        "out": "7\n"
      },
      {
        "in": "9000\n",
        "out": "9\n0\n0\n0\n"
      },
      {
        "in": "1000000000\n",
        "out": "1\n0\n0\n0\n0\n0\n0\n0\n0\n0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nvoid printDigits(long long n)\n{\n    if (n >= 10) printDigits(n / 10);\n    printf(\"%lld\\n\", n % 10);\n}\n\nint main(void)\n{\n    long long n;\n    scanf(\"%lld\", &n);\n    printDigits(n);\n    return 0;\n}\n"
  },
  {
    "id": "c17-04",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "递归求幂",
    "desc": "用递归函数求 x 的 n 次方（n 为非负整数，约定 0^0 = 1）。",
    "inputDesc": "一行两个整数 x 和 n（|x| ≤ 10，0 ≤ n ≤ 10）",
    "outputDesc": "x 的 n 次方（使用 long long 范围）",
    "samples": [
      {
        "in": "2 10\n",
        "out": "1024"
      }
    ],
    "tests": [
      {
        "in": "2 10\n",
        "out": "1024"
      },
      {
        "in": "5 0\n",
        "out": "1"
      },
      {
        "in": "-3 3\n",
        "out": "-27"
      },
      {
        "in": "0 5\n",
        "out": "0\n"
      },
      {
        "in": "-2 2\n",
        "out": "4\n"
      },
      {
        "in": "0 0\n",
        "out": "1\n"
      },
      {
        "in": "10 10\n",
        "out": "10000000000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nlong long power(long long x, int n)\n{\n    if (n == 0) return 1;\n    return x * power(x, n - 1);\n}\n\nint main(void)\n{\n    long long x;\n    int n;\n    if (scanf(\"%lld %d\", &x, &n) != 2) return 0;\n    printf(\"%lld\\n\", power(x, n));\n    return 0;\n}\n"
  },
  {
    "id": "c12-01",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "爬楼梯方案数",
    "desc": "一共有 n 级台阶，每次可以上 1 级或 2 级台阶。请用带记忆化的递归计算走到第 n 级台阶共有多少种不同走法。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 40）",
    "outputDesc": "一个整数，表示总走法数",
    "samples": [
      {
        "in": "3\n",
        "out": "3\n"
      },
      {
        "in": "5\n",
        "out": "8\n"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "1\n"
      },
      {
        "in": "2\n",
        "out": "2\n"
      },
      {
        "in": "3\n",
        "out": "3\n"
      },
      {
        "in": "5\n",
        "out": "8\n"
      },
      {
        "in": "10\n",
        "out": "89\n"
      },
      {
        "in": "35\n",
        "out": "14930352\n"
      },
      {
        "in": "40\n",
        "out": "165580141\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nlong long memo[45];\n\nlong long climb(int n)\n{\n    if (n <= 2) return n;\n    if (memo[n]) return memo[n];\n    memo[n] = climb(n - 1) + climb(n - 2);\n    return memo[n];\n}\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%lld\\n\", climb(n));\n    return 0;\n}\n"
  },
  {
    "id": "c12-03",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "递归分治求数组最大值",
    "desc": "读入 n 个整数，写一个分治递归函数 maxRange(a, l, r)（将区间拆成左右两半分别求最大值再取较大者），输出整个数组的最大值。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^9 ≤ ai ≤ 10^9）",
    "outputDesc": "一个整数，表示最大值",
    "samples": [
      {
        "in": "5\n3 -1 9 4 2\n",
        "out": "9\n"
      }
    ],
    "tests": [
      {
        "in": "5\n3 -1 9 4 2\n",
        "out": "9\n"
      },
      {
        "in": "1\n-42\n",
        "out": "-42\n"
      },
      {
        "in": "4\n-10 -3 -7 -5\n",
        "out": "-3\n"
      },
      {
        "in": "6\n5 5 5 5 5 5\n",
        "out": "5\n"
      },
      {
        "in": "7\n1 2 3 4 5 6 100\n",
        "out": "100\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint maxRange(const int a[], int l, int r)\n{\n    if (l == r) return a[l];\n    int mid = l + (r - l) / 2;\n    int leftMax = maxRange(a, l, mid);\n    int rightMax = maxRange(a, mid + 1, r);\n    return leftMax > rightMax ? leftMax : rightMax;\n}\n\nint main(void)\n{\n    int n, i, a[105];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    printf(\"%d\\n\", maxRange(a, 0, n - 1));\n    return 0;\n}\n"
  },
  {
    "id": "c12-02",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "递归求组合数 C(n, k)",
    "desc": "读入非负整数 n 和 k，利用递推公式 C(n, k) = C(n-1, k-1) + C(n-1, k)（边界 C(n, 0) = C(n, n) = 1）用递归计算组合数 C(n, k)。",
    "inputDesc": "一行两个整数 n 和 k（0 ≤ k ≤ n ≤ 20）",
    "outputDesc": "组合数 C(n, k) 的值",
    "samples": [
      {
        "in": "5 2\n",
        "out": "10\n"
      }
    ],
    "tests": [
      {
        "in": "5 2\n",
        "out": "10\n"
      },
      {
        "in": "6 0\n",
        "out": "1\n"
      },
      {
        "in": "6 6\n",
        "out": "1\n"
      },
      {
        "in": "10 3\n",
        "out": "120\n"
      },
      {
        "in": "20 10\n",
        "out": "184756\n"
      },
      {
        "in": "0 0\n",
        "out": "1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nlong long comb(int n, int k)\n{\n    if (k == 0 || k == n) return 1;\n    return comb(n - 1, k - 1) + comb(n - 1, k);\n}\n\nint main(void)\n{\n    int n, k;\n    scanf(\"%d %d\", &n, &k);\n    printf(\"%lld\\n\", comb(n, k));\n    return 0;\n}\n"
  },
  {
    "id": "c9-ex02",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "递归求 n 阶勒让德多项式",
    "desc": "读入非负整数 n 和实数 x，用递归函数（可加记忆化）计算 n 阶勒让德多项式 P_n(x)。使用 double 类型计算，按 printf(\"%.4f\") 格式输出；若格式化结果为 -0.0000，则统一输出 0.0000。递推关系：P_0(x) = 1；P_1(x) = x；当 n > 1 时，P_n(x) = ((2n - 1) * x * P_{n-1}(x) - (n - 1) * P_{n-2}(x)) / n。",
    "inputDesc": "一行：非负整数 n 与实数 x（0 ≤ n ≤ 15，-1.0 ≤ x ≤ 1.0），两者以空格分隔。",
    "outputDesc": "一行：P_n(x)，使用 double 计算并按 printf(\"%.4f\") 输出；若格式化结果为 -0.0000，则统一输出 0.0000。",
    "samples": [
      {
        "in": "2 0.5\n",
        "out": "-0.1250\n"
      }
    ],
    "tests": [
      {
        "in": "0 0.7\n",
        "out": "1.0000\n"
      },
      {
        "in": "1 -0.25\n",
        "out": "-0.2500\n"
      },
      {
        "in": "2 0.5\n",
        "out": "-0.1250\n"
      },
      {
        "in": "3 0.5\n",
        "out": "-0.4375\n"
      },
      {
        "in": "5 -0.5\n",
        "out": "-0.0898\n"
      },
      {
        "in": "7 0.0\n",
        "out": "0.0000\n"
      },
      {
        "in": "4 0.34\n",
        "out": "0.0000\n"
      },
      {
        "in": "10 1.0\n",
        "out": "1.0000\n"
      },
      {
        "in": "12 0.2\n",
        "out": "-0.1851\n"
      },
      {
        "in": "15 -1.0\n",
        "out": "-1.0000\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\ndouble legendre(int n, double x)\n{\n    if (n == 0) return 1.0;\n    if (n == 1) return x;\n    return ((2.0 * n - 1.0) * x * legendre(n - 1, x)\n            - (n - 1.0) * legendre(n - 2, x)) / n;\n}\n\nint main(void)\n{\n    int n;\n    double x, ans;\n    char buf[64];\n    if (scanf(\"%d %lf\", &n, &x) != 2) return 0;\n    ans = legendre(n, x);\n    snprintf(buf, sizeof(buf), \"%.4f\", ans);\n    if (strcmp(buf, \"-0.0000\") == 0) printf(\"0.0000\\n\");\n    else printf(\"%s\\n\", buf);\n    return 0;\n}\n"
  },
  {
    "id": "c17-01",
    "chapter": "第9章 函数与递归思想",
    "level": 2,
    "title": "汉诺塔步数",
    "desc": "求把 n 个盘子从一根柱移到另一根柱所需的最少步数（即 2^n - 1）。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 30）",
    "outputDesc": "最少步数",
    "samples": [
      {
        "in": "1\n",
        "out": "1"
      }
    ],
    "tests": [
      {
        "in": "1\n",
        "out": "1"
      },
      {
        "in": "3\n",
        "out": "7"
      },
      {
        "in": "10\n",
        "out": "1023"
      },
      {
        "in": "30\n",
        "out": "1073741823\n"
      },
      {
        "in": "2\n",
        "out": "3\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long s = 1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) s *= 2;\n    printf(\"%lld\\n\", s - 1);\n    return 0;\n}"
  },
  {
    "id": "c17-03",
    "chapter": "第9章 函数与递归思想",
    "level": 3,
    "title": "约瑟夫环（最后幸存者）",
    "desc": "n 个人围成一圈，编号从 1 到 n。从 1 号开始报数，每报到 m 的人出圈，下一个人重新从 1 开始报数，直到只剩 1 人。用递归关系 f(n, m) = (f(n-1, m) + m) % n（0-based）或模拟求最后留下的人的编号。",
    "inputDesc": "一行两个正整数 n 和 m（1 ≤ n ≤ 1000，1 ≤ m ≤ 1000）",
    "outputDesc": "最后幸存者的编号（1 到 n）",
    "samples": [
      {
        "in": "5 2\n",
        "out": "3\n"
      },
      {
        "in": "7 3\n",
        "out": "4\n"
      }
    ],
    "tests": [
      {
        "in": "5 2\n",
        "out": "3\n"
      },
      {
        "in": "7 3\n",
        "out": "4\n"
      },
      {
        "in": "1 5\n",
        "out": "1\n"
      },
      {
        "in": "10 1\n",
        "out": "10\n"
      },
      {
        "in": "41 3\n",
        "out": "31\n"
      },
      {
        "in": "1 1000\n",
        "out": "1\n"
      },
      {
        "in": "1000 1\n",
        "out": "1000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, ans = 0;\n    if (scanf(\"%d %d\", &n, &m) != 2) return 0;\n    for (i = 2; i <= n; i++) ans = (ans + m) % i;\n    printf(\"%d\\n\", ans + 1);\n    return 0;\n}\n"
  },
  {
    "id": "c9-ex03",
    "chapter": "第9章 函数与递归思想",
    "level": 3,
    "title": "一维 K-means(K=2) 异常温度检测",
    "desc": "用模块化函数实现一维 K-means（K=2）聚类，并据此检测异常温度。统一取浮点比较容差 EPS = 1e-9。\n步骤：\n1. 读入 n 个温度与阈值 T；复制温度数组并按升序排序（不改变原数组顺序）。初始化两个聚类中心：centers[0] = sorted[(int)(1.0 * 1 / 2 * (n - 1))]，centers[1] = sorted[n - 1]。\n2. 最多迭代 1000 轮：对每个温度分别计算到 centers[0] 与 centers[1] 的绝对距离 d0、d1；若 d0 ≤ d1 + EPS 则归入类 0，否则归入类 1；对每个非空类，将中心更新为该类所有温度的平均值（空类的中心保持不变）；若本轮所有点的类别标签与上一轮完全相同，或两个中心变化量的最大值 < 1e-6，则停止迭代。首轮不存在上一轮标签，不能因“标签相同”而提前停止（首轮只允许按中心变化量判断）。\n3. 迭代结束后令 low = min(centers[0], centers[1])，high = max(centers[0], centers[1])；若第 i 个温度（i 从 1 开始）满足 data[i] < low - T - EPS 或 data[i] > high + T + EPS，则判定为异常（异常判定必须使用未舍入的聚类中心 low、high，不得使用输出时保留 4 位小数后的值）。\n输出 low 与 high（按 printf(\"%.4f\") 保留 4 位小数）以及所有异常数据的 1-based 序号。",
    "inputDesc": "第一行：整数 n 与实数阈值 T（4 ≤ n ≤ 50，0 < T ≤ 100.0）；第二行：n 个实数温度（以空格分隔，-100.0 ≤ 温度 ≤ 100.0）。",
    "outputDesc": "第一行：low 与 high（各按 printf(\"%.4f\") 保留 4 位小数，空格分隔）；第二行：按升序输出所有异常数据的 1-based 序号（空格分隔）；若无异常则输出 none。异常判定使用未舍入的聚类中心。",
    "samples": [
      {
        "in": "20 5.0\n8.5 40.5 22.8 37.8 23.0 37.0 23.6 41.8 36.2 35.5 10.2 24.5 34.8 34.2 33.6 42.3 33.0 25.0 32.0 31.2\n",
        "out": "19.6571 36.1462\n1 8 11 16\n"
      }
    ],
    "tests": [
      {
        "in": "20 5.0\n8.5 40.5 22.8 37.8 23.0 37.0 23.6 41.8 36.2 35.5 10.2 24.5 34.8 34.2 33.6 42.3 33.0 25.0 32.0 31.2\n",
        "out": "19.6571 36.1462\n1 8 11 16\n"
      },
      {
        "in": "5 5.0\n20.0 21.0 22.0 19.0 23.0\n",
        "out": "20.0000 22.5000\nnone\n"
      },
      {
        "in": "4 1.0\n10.0 12.0 30.0 32.0\n",
        "out": "11.0000 31.0000\nnone\n"
      },
      {
        "in": "6 2.5\n25.0 25.0 25.0 25.0 25.0 25.0\n",
        "out": "25.0000 25.0000\nnone\n"
      },
      {
        "in": "6 2.0\n-30.0 -5.0 -4.0 -6.0 -3.0 -20.0\n",
        "out": "-25.0000 -4.5000\n1\n"
      },
      {
        "in": "9 2.0\n30.0 31.0 32.0 33.0 34.0 35.0 36.0 45.0 50.0\n",
        "out": "33.0000 47.5000\n1 9\n"
      },
      {
        "in": "50 100.0\n20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0 20.0 35.0\n",
        "out": "20.0000 35.0000\nnone\n"
      },
      {
        "in": "4 1.0\n0.1 0.1 0.2 0.3\n",
        "out": "0.1333 0.3000\nnone\n"
      },
      {
        "in": "6 5.0\n-5.0 2.5 2.5 17.5 17.5 25.0\n",
        "out": "0.0000 20.0000\nnone\n"
      }
    ],
    "answer": "#include <stdio.h>\n\n#define EPS 1e-9\n\ndouble absd(double x)\n{\n    return x < 0.0 ? -x : x;\n}\n\nvoid sort_copy(const double *src, double *dst, int n)\n{\n    int i, j;\n    for (i = 0; i < n; i++) dst[i] = src[i];\n    for (i = 1; i < n; i++) {\n        double key = dst[i];\n        j = i - 1;\n        while (j >= 0 && dst[j] > key) {\n            dst[j + 1] = dst[j];\n            j--;\n        }\n        dst[j + 1] = key;\n    }\n}\n\nvoid kmeans2(const double *data, int n, double centers[2])\n{\n    double sorted[50];\n    double sum[2];\n    int cnt[2];\n    int labels[50];\n    int newlabels[50];\n    int i, k, iter;\n    int hasPrev = 0;\n    sort_copy(data, sorted, n);\n    centers[0] = sorted[(int)(1.0 * 1 / 2 * (n - 1))];\n    centers[1] = sorted[n - 1];\n    for (i = 0; i < n; i++) labels[i] = -1;\n    for (iter = 0; iter < 1000; iter++) {\n        double newc[2];\n        double delta = 0.0;\n        int same = hasPrev ? 1 : 0;\n        sum[0] = 0.0;\n        sum[1] = 0.0;\n        cnt[0] = 0;\n        cnt[1] = 0;\n        for (i = 0; i < n; i++) {\n            double d0 = absd(data[i] - centers[0]);\n            double d1 = absd(data[i] - centers[1]);\n            int lab = (d0 <= d1 + EPS) ? 0 : 1;\n            newlabels[i] = lab;\n            sum[lab] += data[i];\n            cnt[lab]++;\n            if (newlabels[i] != labels[i]) same = 0;\n        }\n        newc[0] = centers[0];\n        newc[1] = centers[1];\n        for (k = 0; k < 2; k++) {\n            if (cnt[k] > 0) newc[k] = sum[k] / cnt[k];\n        }\n        for (k = 0; k < 2; k++) {\n            double d = absd(newc[k] - centers[k]);\n            if (d > delta) delta = d;\n        }\n        for (i = 0; i < n; i++) labels[i] = newlabels[i];\n        centers[0] = newc[0];\n        centers[1] = newc[1];\n        hasPrev = 1;\n        if (same || delta < 1e-6) break;\n    }\n}\n\nint main(void)\n{\n    int n, i, first = 1;\n    double T;\n    double data[50];\n    double centers[2];\n    double low, high, pl, ph;\n    if (scanf(\"%d %lf\", &n, &T) != 2) return 0;\n    for (i = 0; i < n; i++) {\n        if (scanf(\"%lf\", &data[i]) != 1) return 0;\n    }\n    kmeans2(data, n, centers);\n    low = centers[0] < centers[1] ? centers[0] : centers[1];\n    high = centers[0] > centers[1] ? centers[0] : centers[1];\n    pl = low;\n    ph = high;\n    if (pl > -0.00005 && pl < 0.00005) pl = 0.0;\n    if (ph > -0.00005 && ph < 0.00005) ph = 0.0;\n    printf(\"%.4f %.4f\\n\", pl, ph);\n    for (i = 0; i < n; i++) {\n        if (data[i] < low - T - EPS || data[i] > high + T + EPS) {\n            if (!first) putchar(' ');\n            printf(\"%d\", i + 1);\n            first = 0;\n        }\n    }\n    if (first) printf(\"none\");\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c16-01",
    "chapter": "第10章 进制与位运算",
    "level": 1,
    "title": "十进制转二进制",
    "desc": "读入一个非负整数，输出它的二进制形式（不含前导零；输入为 0 时输出 0）。",
    "inputDesc": "一个非负整数 n（0 ≤ n ≤ 2^30-1，即 1073741823）",
    "outputDesc": "二进制字符串",
    "samples": [
      {
        "in": "10\n",
        "out": "1010"
      }
    ],
    "tests": [
      {
        "in": "10\n",
        "out": "1010"
      },
      {
        "in": "0\n",
        "out": "0"
      },
      {
        "in": "255\n",
        "out": "11111111"
      },
      {
        "in": "1073741823\n",
        "out": "111111111111111111111111111111\n"
      },
      {
        "in": "1\n",
        "out": "1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n;\n    int bits[64], k = 0, i;\n    scanf(\"%lld\", &n);\n    if (n == 0) { printf(\"0\\n\"); return 0; }\n    while (n > 0) { bits[k++] = (int)(n % 2); n /= 2; }\n    for (i = k - 1; i >= 0; i--) printf(\"%d\", bits[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c16-03",
    "chapter": "第10章 进制与位运算",
    "level": 1,
    "title": "二进制转十进制",
    "desc": "读入一个只含 0 和 1 的字符串，输出它对应的十进制数。",
    "inputDesc": "一个只含 0 和 1 的 ASCII 字符串（长度 1~31 字节）",
    "outputDesc": "十进制整数",
    "samples": [
      {
        "in": "1010\n",
        "out": "10"
      }
    ],
    "tests": [
      {
        "in": "1010\n",
        "out": "10"
      },
      {
        "in": "1\n",
        "out": "1"
      },
      {
        "in": "11111111\n",
        "out": "255"
      },
      {
        "in": "0\n",
        "out": "0\n"
      },
      {
        "in": "1111111111111111111111111111111\n",
        "out": "2147483647\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[40];\n    unsigned long long v = 0;\n    int i;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) v = v * 2 + (s[i] - '0');\n    printf(\"%llu\\n\", v);\n    return 0;\n}"
  },
  {
    "id": "c16-04",
    "chapter": "第10章 进制与位运算",
    "level": 2,
    "title": "二进制中 1 的个数",
    "desc": "读入一个非负整数，输出它二进制表示中 1 的个数（按 32 位无符号整数 unsigned int 处理）。",
    "inputDesc": "一个非负整数 n（0 ≤ n ≤ 2^32-1，即 4294967295；假定 unsigned int 为 32 位）",
    "outputDesc": "1 的个数",
    "samples": [
      {
        "in": "7\n",
        "out": "3"
      }
    ],
    "tests": [
      {
        "in": "7\n",
        "out": "3"
      },
      {
        "in": "0\n",
        "out": "0"
      },
      {
        "in": "1024\n",
        "out": "1"
      },
      {
        "in": "255\n",
        "out": "8\n"
      },
      {
        "in": "4294967295\n",
        "out": "32\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int n;\n    int c = 0;\n    scanf(\"%u\", &n);\n    while (n) { n &= n - 1; c++; }\n    printf(\"%d\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c16-05",
    "chapter": "第10章 进制与位运算",
    "level": 2,
    "title": "判断 2 的幂",
    "desc": "判断一个正整数是不是 2 的整数次幂。是输出 yes，否则 no。",
    "inputDesc": "一个正整数 n（1 ≤ n ≤ 2^31-1，即 2147483647）",
    "outputDesc": "yes 或 no",
    "samples": [
      {
        "in": "8\n",
        "out": "yes"
      }
    ],
    "tests": [
      {
        "in": "8\n",
        "out": "yes"
      },
      {
        "in": "12\n",
        "out": "no"
      },
      {
        "in": "1\n",
        "out": "yes"
      },
      {
        "in": "2\n",
        "out": "yes\n"
      },
      {
        "in": "1073741824\n",
        "out": "yes\n"
      },
      {
        "in": "2147483647\n",
        "out": "no\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int n;\n    scanf(\"%u\", &n);\n    printf((n > 0 && (n & (n - 1)) == 0) ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c16-02",
    "chapter": "第10章 进制与位运算",
    "level": 2,
    "title": "十六进制转十进制",
    "desc": "读入一个不含 0x 前缀的 ASCII 十六进制字符串（可能包含大小写字母 A-F / a-f），将其转换为对应的十进制非负整数并输出。",
    "inputDesc": "一个不含任何空白字符的 ASCII 十六进制字符串（长度 1~8 字节，对应值不超过 2^32-1）",
    "outputDesc": "对应的十进制无符号整数",
    "samples": [
      {
        "in": "FF\n",
        "out": "255\n"
      },
      {
        "in": "1a3\n",
        "out": "419\n"
      }
    ],
    "tests": [
      {
        "in": "FF\n",
        "out": "255\n"
      },
      {
        "in": "1a3\n",
        "out": "419\n"
      },
      {
        "in": "0\n",
        "out": "0\n"
      },
      {
        "in": "7FFFFFFF\n",
        "out": "2147483647\n"
      },
      {
        "in": "DeAdBeEf\n",
        "out": "3735928559\n"
      },
      {
        "in": "FFFFFFFF\n",
        "out": "4294967295\n"
      },
      {
        "in": "ffffffff\n",
        "out": "4294967295\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[9];\n    unsigned long long v = 0;\n    int i;\n    scanf(\"%8s\", s);\n    for (i = 0; s[i] != '\\0'; i++) {\n        int d = 0;\n        if (s[i] >= '0' && s[i] <= '9') d = s[i] - '0';\n        else if (s[i] >= 'A' && s[i] <= 'F') d = s[i] - 'A' + 10;\n        else if (s[i] >= 'a' && s[i] <= 'f') d = s[i] - 'a' + 10;\n        v = v * 16 + (unsigned long long)d;\n    }\n    printf(\"%llu\\n\", v);\n    return 0;\n}\n"
  },
  {
    "id": "c16-06",
    "chapter": "第10章 进制与位运算",
    "level": 3,
    "title": "十进制转任意 B 进制",
    "desc": "读入非负整数 n 和目标进制 B（2 ≤ B ≤ 16），输出 n 的 B 进制表示（不含前导零，超过 9 的数位用大写字母 A~F 表示；n 为 0 时输出 0）。",
    "inputDesc": "一行两个整数 n 和 B（0 ≤ n ≤ 10^9，2 ≤ B ≤ 16）",
    "outputDesc": "转换后的 B 进制字符串",
    "samples": [
      {
        "in": "255 16\n",
        "out": "FF\n"
      },
      {
        "in": "100 7\n",
        "out": "202\n"
      }
    ],
    "tests": [
      {
        "in": "255 16\n",
        "out": "FF\n"
      },
      {
        "in": "100 7\n",
        "out": "202\n"
      },
      {
        "in": "0 2\n",
        "out": "0\n"
      },
      {
        "in": "35 12\n",
        "out": "2B\n"
      },
      {
        "in": "1000000000 16\n",
        "out": "3B9ACA00\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n;\n    int base, k = 0, i;\n    char digits[] = \"0123456789ABCDEF\";\n    char buf[64];\n    scanf(\"%lld %d\", &n, &base);\n    if (n == 0) {\n        printf(\"0\\n\");\n        return 0;\n    }\n    while (n > 0) {\n        buf[k++] = digits[n % base];\n        n /= base;\n    }\n    for (i = k - 1; i >= 0; i--) putchar(buf[i]);\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c10-01",
    "chapter": "第11章 指针与结构体",
    "level": 1,
    "title": "用指针遍历数组求和",
    "desc": "读入 n 个整数，用指针遍历数组求它们的和（不要用下标 a[i] 访问）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^5 ≤ ai ≤ 10^5）",
    "outputDesc": "和",
    "samples": [
      {
        "in": "4\n1 2 3 4\n",
        "out": "10\n"
      }
    ],
    "tests": [
      {
        "in": "4\n1 2 3 4\n",
        "out": "10\n"
      },
      {
        "in": "1\n-5\n",
        "out": "-5\n"
      },
      {
        "in": "3\n10 -2 0\n",
        "out": "8\n"
      },
      {
        "in": "2\n-100000 100000\n",
        "out": "0\n"
      },
      {
        "in": "3\n100000 100000 100000\n",
        "out": "300000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], *p, sum = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (p = a; p < a + n; p++) sum += *p;\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c10-02",
    "chapter": "第11章 指针与结构体",
    "level": 1,
    "title": "用指针交换两个数",
    "desc": "读入两个整数，用指针作为参数的交换函数把它们互换后输出。",
    "inputDesc": "一行两个整数 a、b（-10^9 ≤ a,b ≤ 10^9）",
    "outputDesc": "交换后的两个整数，空格分隔",
    "samples": [
      {
        "in": "3 5\n",
        "out": "5 3\n"
      }
    ],
    "tests": [
      {
        "in": "3 5\n",
        "out": "5 3\n"
      },
      {
        "in": "-1 0\n",
        "out": "0 -1\n"
      },
      {
        "in": "7 7\n",
        "out": "7 7\n"
      },
      {
        "in": "0 0\n",
        "out": "0 0\n"
      },
      {
        "in": "-1000000000 1000000000\n",
        "out": "1000000000 -1000000000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nvoid swap(int *x, int *y)\n{\n    int t = *x;\n    *x = *y;\n    *y = t;\n}\n\nint main(void)\n{\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    swap(&a, &b);\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}\n"
  },
  {
    "id": "c10-03",
    "chapter": "第11章 指针与结构体",
    "level": 2,
    "title": "用指针反转数组指定区间",
    "desc": "读入 n 个整数和闭区间 [L, R]（下标从 0 开始），用首尾双指针将 a[L..R] 原地反转，然后输出整个数组。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数（-10^9 ≤ ai ≤ 10^9）；第三行两个整数 L 和 R（0 ≤ L ≤ R < n）",
    "outputDesc": "反转指定区间后的 n 个整数，空格分隔",
    "samples": [
      {
        "in": "6\n1 2 3 4 5 6\n1 4\n",
        "out": "1 5 4 3 2 6\n"
      }
    ],
    "tests": [
      {
        "in": "6\n1 2 3 4 5 6\n1 4\n",
        "out": "1 5 4 3 2 6\n"
      },
      {
        "in": "5\n10 20 30 40 50\n0 4\n",
        "out": "50 40 30 20 10\n"
      },
      {
        "in": "4\n-1 -2 -3 -4\n2 2\n",
        "out": "-1 -2 -3 -4\n"
      },
      {
        "in": "1\n99\n0 0\n",
        "out": "99\n"
      },
      {
        "in": "5\n7 8 9 10 11\n3 4\n",
        "out": "7 8 9 11 10\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nvoid reverseRange(int *l, int *r)\n{\n    while (l < r) {\n        int t = *l;\n        *l = *r;\n        *r = t;\n        l++;\n        r--;\n    }\n}\n\nint main(void)\n{\n    int n, l, r, i, a[105];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d %d\", &l, &r);\n    reverseRange(a + l, a + r);\n    for (i = 0; i < n; i++) {\n        if (i) printf(\" \");\n        printf(\"%d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c10-04",
    "chapter": "第11章 指针与结构体",
    "level": 3,
    "title": "子串首次出现位置（手写 strstr）",
    "desc": "读入主串 s 和模式串 t（均为不含任何空白字符的 ASCII 字符串），用指针遍历查找 t 在 s 中第一次出现的起始下标（从 0 开始）；若不存在输出 -1（不要直接调用 strstr）。",
    "inputDesc": "两行，每行一个不含任何空白字符的 ASCII 字符串（长度 1~100 字节）",
    "outputDesc": "首次出现的 0-based 下标，或 -1",
    "samples": [
      {
        "in": "ababcabc\nabc\n",
        "out": "2\n"
      }
    ],
    "tests": [
      {
        "in": "ababcabc\nabc\n",
        "out": "2\n"
      },
      {
        "in": "hello\nworld\n",
        "out": "-1\n"
      },
      {
        "in": "aaaaa\naaa\n",
        "out": "0\n"
      },
      {
        "in": "abc\nabcd\n",
        "out": "-1\n"
      },
      {
        "in": "mississippi\npi\n",
        "out": "9\n"
      },
      {
        "in": "abc\nabc\n",
        "out": "0\n"
      },
      {
        "in": "baaaaa\naaa\n",
        "out": "1\n"
      },
      {
        "in": "abcde\nde\n",
        "out": "3\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint findSub(const char *s, const char *t)\n{\n    const char *p, *q, *r;\n    for (p = s; *p != '\\0'; p++) {\n        q = p;\n        r = t;\n        while (*q != '\\0' && *r != '\\0' && *q == *r) {\n            q++;\n            r++;\n        }\n        if (*r == '\\0') return (int)(p - s);\n    }\n    return -1;\n}\n\nint main(void)\n{\n    char s[105], t[105];\n    scanf(\"%100s%100s\", s, t);\n    printf(\"%d\\n\", findSub(s, t));\n    return 0;\n}\n"
  },
  {
    "id": "c20-04",
    "chapter": "第11章 指针与结构体",
    "level": 1,
    "title": "年龄最大的人",
    "desc": "读入 n 条「姓名 年龄」记录，输出年龄最大者的姓名（并列取最先出现的）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行「姓名 年龄」（姓名为不含任何空白字符的 ASCII 字符串，长度 1~20 字节；0 ≤ 年龄 ≤ 150）",
    "outputDesc": "姓名",
    "samples": [
      {
        "in": "3\ntom 20\namy 22\nbob 19\n",
        "out": "amy"
      }
    ],
    "tests": [
      {
        "in": "3\ntom 20\namy 22\nbob 19\n",
        "out": "amy"
      },
      {
        "in": "2\nx 30\ny 30\n",
        "out": "x"
      },
      {
        "in": "1\nsolo 1\n",
        "out": "solo\n"
      },
      {
        "in": "4\na 10\nb 150\nc 20\nd 150\n",
        "out": "b\n"
      },
      {
        "in": "3\na 0\nb 1\nc 2\n",
        "out": "c\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct person { char name[21]; int age; };\n\nint main(void)\n{\n    int n, i, best = 0;\n    struct person a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %d\", a[i].name, &a[i].age);\n    for (i = 1; i < n; i++) if (a[i].age > a[best].age) best = i;\n    printf(\"%s\\n\", a[best].name);\n    return 0;\n}"
  },
  {
    "id": "c11-03",
    "chapter": "第11章 指针与结构体",
    "level": 2,
    "title": "按学号查找姓名",
    "desc": "读入 n 条「学号 姓名」记录（学号互不相同），再读入学号，输出对应姓名；找不到输出 not found。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行「学号 姓名」（学号为互不相同的 1~10^9 整数；姓名为不含任何空白字符的 ASCII 字符串，长度 1~30 字节）；最后一行一个待查学号（1~10^9）",
    "outputDesc": "姓名，或 not found",
    "samples": [
      {
        "in": "2\n1001 tom\n1002 amy\n1002\n",
        "out": "amy\n"
      }
    ],
    "tests": [
      {
        "in": "2\n1001 tom\n1002 amy\n1002\n",
        "out": "amy\n"
      },
      {
        "in": "1\n1001 tom\n9999\n",
        "out": "not found\n"
      },
      {
        "in": "3\n1 a\n2 b\n3 c\n1\n",
        "out": "a\n"
      },
      {
        "in": "2\n1 a\n2 b\n2\n",
        "out": "b\n"
      },
      {
        "in": "2\n1000000000 a\n1 b\n1\n",
        "out": "b\n"
      }
    ],
    "answer": "#include <stdio.h>\n\ntypedef struct {\n    int id;\n    char name[32];\n} Student;\n\nint main(void)\n{\n    int n, i, target;\n    Student s[105];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d %31s\", &s[i].id, s[i].name);\n    scanf(\"%d\", &target);\n    for (i = 0; i < n; i++) {\n        if (s[i].id == target) {\n            printf(\"%s\\n\", s[i].name);\n            return 0;\n        }\n    }\n    printf(\"not found\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c11-02",
    "chapter": "第11章 指针与结构体",
    "level": 2,
    "title": "平均分与最高分",
    "desc": "读入 n 名学生成绩，输出平均分（保留一位小数）和最高分学生的姓名；最高分并列时取最先出现的。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行「姓名 分数」（姓名为不含任何空白字符的 ASCII 字符串，长度 1~20 字节；0 ≤ 分数 ≤ 100）",
    "outputDesc": "一行：avg=平均分 top=姓名",
    "samples": [
      {
        "in": "3\ntom 85\namy 92\nbob 78\n",
        "out": "avg=85.0 top=amy\n"
      }
    ],
    "tests": [
      {
        "in": "3\ntom 85\namy 92\nbob 78\n",
        "out": "avg=85.0 top=amy\n"
      },
      {
        "in": "2\na 90\nb 90\n",
        "out": "avg=90.0 top=a\n"
      },
      {
        "in": "4\na 60\nb 70\nc 80\nd 91\n",
        "out": "avg=75.2 top=d\n"
      },
      {
        "in": "1\nx 0\n",
        "out": "avg=0.0 top=x\n"
      },
      {
        "in": "3\na 100\nb 100\nc 99\n",
        "out": "avg=99.7 top=a\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct stu { char name[21]; int score; };\n\nint main(void)\n{\n    int n, i, sum = 0, best = 0;\n    struct stu a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%s %d\", a[i].name, &a[i].score);\n        sum += a[i].score;\n        if (i == 0 || a[i].score > a[best].score) best = i;\n    }\n    printf(\"avg=%.1f top=%s\\n\", (double)sum / n, a[best].name);\n    return 0;\n}\n"
  },
  {
    "id": "c20-05",
    "chapter": "第11章 指针与结构体",
    "level": 2,
    "title": "按学号排序",
    "desc": "读入 n 条「学号 姓名」记录（学号互不相同），按学号从小到大输出「学号 姓名」。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行「学号 姓名」（学号为互不相同的 1~10^9 整数；姓名为不含任何空白字符的 ASCII 字符串，长度 1~20 字节）",
    "outputDesc": "排序后的 n 行",
    "samples": [
      {
        "in": "3\n1003 c\n1001 a\n1002 b\n",
        "out": "1001 a\n1002 b\n1003 c"
      }
    ],
    "tests": [
      {
        "in": "3\n1003 c\n1001 a\n1002 b\n",
        "out": "1001 a\n1002 b\n1003 c"
      },
      {
        "in": "1\n7 x\n",
        "out": "7 x"
      },
      {
        "in": "3\n10 c\n2 a\n1 b\n",
        "out": "1 b\n2 a\n10 c\n"
      },
      {
        "in": "2\n1000000000 max\n1 min\n",
        "out": "1 min\n1000000000 max\n"
      },
      {
        "in": "4\n20 d\n4 b\n100 a\n3 c\n",
        "out": "3 c\n4 b\n20 d\n100 a\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct stu { int id; char name[21]; };\n\nint main(void)\n{\n    int n, i, j;\n    struct stu a[100], t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d %20s\", &a[i].id, a[i].name);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j].id > a[j + 1].id) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) printf(\"%d %s\\n\", a[i].id, a[i].name);\n    return 0;\n}\n"
  },
  {
    "id": "c11-01",
    "chapter": "第11章 指针与结构体",
    "level": 2,
    "title": "学生成绩排序",
    "desc": "读入 n 名学生（姓名与分数），按分数从高到低输出，分数相同保持输入顺序。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行「姓名 分数」（姓名为不含任何空白字符的 ASCII 字符串，长度 1~20 字节；0 ≤ 分数 ≤ 100）",
    "outputDesc": "排序后的 n 行，格式「姓名 分数」",
    "samples": [
      {
        "in": "3\ntom 85\namy 92\nbob 78\n",
        "out": "amy 92\ntom 85\nbob 78\n"
      }
    ],
    "tests": [
      {
        "in": "3\ntom 85\namy 92\nbob 78\n",
        "out": "amy 92\ntom 85\nbob 78\n"
      },
      {
        "in": "2\na 60\nb 60\n",
        "out": "a 60\nb 60\n"
      },
      {
        "in": "1\nsolo 100\n",
        "out": "solo 100\n"
      },
      {
        "in": "4\na 70\nb 90\nc 90\nd 80\n",
        "out": "b 90\nc 90\nd 80\na 70\n"
      },
      {
        "in": "3\nx 0\ny 100\nz 0\n",
        "out": "y 100\nx 0\nz 0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct stu { char name[21]; int score; };\n\nint main(void)\n{\n    int n, i, j;\n    struct stu a[100], t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %d\", a[i].name, &a[i].score);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j].score < a[j + 1].score) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) printf(\"%s %d\\n\", a[i].name, a[i].score);\n    return 0;\n}\n"
  },
  {
    "id": "c20-01",
    "chapter": "第11章 指针与结构体",
    "level": 3,
    "title": "多关键字成绩排名",
    "desc": "读入 n 名学生的「学号 语文 数学」成绩。按总分从高到低排名；总分相同按数学从高到低；仍相同按学号从小到大。输出排序后的「学号 总分」。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行三个整数：学号 语文 数学（学号为互不相同的 1~10^9 整数，0 ≤ 语文、数学 ≤ 100）",
    "outputDesc": "排序后的 n 行，每行格式：学号 总分",
    "samples": [
      {
        "in": "4\n103 80 90\n101 85 85\n102 80 90\n104 95 90\n",
        "out": "104 185\n102 170\n103 170\n101 170\n"
      }
    ],
    "tests": [
      {
        "in": "4\n103 80 90\n101 85 85\n102 80 90\n104 95 90\n",
        "out": "104 185\n102 170\n103 170\n101 170\n"
      },
      {
        "in": "1\n2001 100 100\n",
        "out": "2001 200\n"
      },
      {
        "in": "3\n10 50 50\n5 50 50\n8 50 50\n",
        "out": "5 100\n8 100\n10 100\n"
      },
      {
        "in": "3\n1 60 40\n2 40 60\n3 50 50\n",
        "out": "2 100\n3 100\n1 100\n"
      },
      {
        "in": "4\n1001 0 0\n1002 99 1\n1003 1 99\n1004 50 51\n",
        "out": "1004 101\n1003 100\n1002 100\n1001 0\n"
      }
    ],
    "answer": "#include <stdio.h>\n\ntypedef struct {\n    int id;\n    int cn;\n    int math;\n    int total;\n} Stu;\n\nint better(Stu a, Stu b)\n{\n    if (a.total != b.total) return a.total > b.total;\n    if (a.math != b.math) return a.math > b.math;\n    return a.id < b.id;\n}\n\nint main(void)\n{\n    int n, i, j;\n    Stu s[105], tmp;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d %d %d\", &s[i].id, &s[i].cn, &s[i].math);\n        s[i].total = s[i].cn + s[i].math;\n    }\n    for (i = 0; i < n - 1; i++) {\n        for (j = 0; j < n - 1 - i; j++) {\n            if (better(s[j + 1], s[j])) {\n                tmp = s[j]; s[j] = s[j + 1]; s[j + 1] = tmp;\n            }\n        }\n    }\n    for (i = 0; i < n; i++) {\n        printf(\"%d %d\\n\", s[i].id, s[i].total);\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c8-01",
    "chapter": "第12章 文件读写与综合实战",
    "level": 1,
    "title": "从文件读整数求和",
    "desc": "文件 a.txt 中有若干整数（用空白分隔）。打开 a.txt，读出全部整数并输出它们的和；空文件视为 0 个整数，输出 0；文件打不开时返回 1。",
    "inputDesc": "无标准输入；数据在程序当前目录的 a.txt 中（0~1000 个整数，-10^5 ≤ x ≤ 10^5，空白分隔）",
    "outputDesc": "所有整数的和",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "1 2 3 4 5\n"
        },
        "out": "15\n"
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "1 2 3 4 5\n"
        },
        "out": "15\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "10\n-5\n7\n"
        },
        "out": "12\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "100\n"
        },
        "out": "100\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "1 -2 3\r\n-4"
        },
        "out": "-2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int a, sum = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while (fscanf(fp, \"%d\", &a) == 1)\n        sum += a;\n    fclose(fp);\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c8-02",
    "chapter": "第12章 文件读写与综合实战",
    "level": 1,
    "title": "从文件读整数求最大值",
    "desc": "a.txt 中有若干整数。读出全部整数，输出其中最大的一个。",
    "inputDesc": "无标准输入；数据在 a.txt 中（1~1000 个整数，-10^5 ≤ x ≤ 10^5，空格或换行分隔，至少一个整数）",
    "outputDesc": "最大值",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "3 9 2 9 1\n"
        },
        "out": "9\n"
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "3 9 2 9 1\n"
        },
        "out": "9\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "-3 -9 -1\n"
        },
        "out": "-1\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "42\n"
        },
        "out": "42\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "100000 -100000"
        },
        "out": "100000\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "-100000"
        },
        "out": "-100000\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int a, max, first = 1;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while (fscanf(fp, \"%d\", &a) == 1) {\n        if (first) { max = a; first = 0; }\n        else if (a > max) max = a;\n    }\n    fclose(fp);\n    printf(\"%d\\n\", max);\n    return 0;\n}\n"
  },
  {
    "id": "c8-03",
    "chapter": "第12章 文件读写与综合实战",
    "level": 1,
    "title": "统计文件中的非空白字符",
    "desc": "统计 a.txt 中非空白字符的个数；空白字符按 C 标准 isspace 定义（空格、制表符、换行、回车、换页、垂直制表符）。",
    "inputDesc": "无标准输入；数据在 a.txt 中（文本文件，字节数 0~10000，可含空格、制表符、换行和 CRLF）",
    "outputDesc": "非空白字符（字节）个数",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "hello world\n"
        },
        "out": "10\n"
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "hello world\n"
        },
        "out": "10\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "ab c\n\nde\n"
        },
        "out": "5\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "   \n"
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "a\tb\r\n \r\nc"
        },
        "out": "3\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, n = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) {\n        if (!isspace((unsigned char)c)) n++;\n    }\n    fclose(fp);\n    printf(\"%d\\n\", n);\n    return 0;\n}\n"
  },
  {
    "id": "c8-04",
    "chapter": "第12章 文件读写与综合实战",
    "level": 1,
    "title": "把 1 到 N 写入文件",
    "desc": "读入 N，把 1 到 N 依次写入 out.txt，每个数字占一行（程序不向屏幕输出）。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 100）",
    "outputDesc": "无标准输出；结果写入当前目录的 out.txt",
    "samples": [
      {
        "in": "3\n",
        "out": "(结果写入 out.txt)\n",
        "checkFiles": {
          "out.txt": "1\n2\n3\n"
        }
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "checkFiles": {
          "out.txt": "1\n2\n3\n"
        }
      },
      {
        "in": "1\n",
        "checkFiles": {
          "out.txt": "1\n"
        }
      },
      {
        "in": "5\n",
        "checkFiles": {
          "out.txt": "1\n2\n3\n4\n5\n"
        }
      },
      {
        "in": "2\n",
        "checkFiles": {
          "out.txt": "1\n2\n"
        }
      },
      {
        "in": "100\n",
        "checkFiles": {
          "out.txt": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100\n"
        }
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int n, i;\n    scanf(\"%d\", &n);\n    fp = fopen(\"out.txt\", \"w\");\n    if (fp == NULL) return 1;\n    for (i = 1; i <= n; i++)\n        fprintf(fp, \"%d\\n\", i);\n    fclose(fp);\n    return 0;\n}\n"
  },
  {
    "id": "c8-05",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "把偶数写入文件",
    "desc": "a.txt 中有若干整数。读出它们，把其中的偶数按原顺序写入 out.txt，每个一行；即使 a.txt 为空或没有偶数，也要创建空的 out.txt。",
    "inputDesc": "无标准输入；数据在 a.txt 中（0~1000 个整数，-10^5 ≤ x ≤ 10^5）",
    "outputDesc": "无标准输出；结果写入 out.txt",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "1 2 3 4 5 6\n"
        },
        "checkFiles": {
          "out.txt": "2\n4\n6\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "1 2 3 4 5 6\n"
        },
        "checkFiles": {
          "out.txt": "2\n4\n6\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "1 3 5\n"
        },
        "checkFiles": {
          "out.txt": ""
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "8 -2 0\n"
        },
        "checkFiles": {
          "out.txt": "8\n-2\n0\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "checkFiles": {
          "out.txt": ""
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "2 3 4"
        },
        "checkFiles": {
          "out.txt": "2\n4\n"
        }
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *in, *out;\n    int a;\n    in = fopen(\"a.txt\", \"r\");\n    if (in == NULL) return 1;\n    out = fopen(\"out.txt\", \"w\");\n    if (out == NULL) { fclose(in); return 1; }\n    while (fscanf(in, \"%d\", &a) == 1)\n        if (a % 2 == 0) fprintf(out, \"%d\\n\", a);\n    fclose(in);\n    fclose(out);\n    return 0;\n}\n"
  },
  {
    "id": "c8-06",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "复制文件",
    "desc": "把 a.txt 的内容按字节原样复制到 b.txt（使用二进制读写 rb/wb，不改变任何字节，包括 CRLF）。",
    "inputDesc": "无标准输入；源文件为 a.txt（字节数 0~10000，逐字节原样复制）",
    "outputDesc": "无标准输出；结果写入 b.txt",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "abc\n123\n"
        },
        "checkFiles": {
          "b.txt": "abc\n123\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "abc\n123\n"
        },
        "checkFiles": {
          "b.txt": "abc\n123\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "single line\n"
        },
        "checkFiles": {
          "b.txt": "single line\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "checkFiles": {
          "b.txt": ""
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "a"
        },
        "checkFiles": {
          "b.txt": "a"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "line1\r\nline2"
        },
        "checkFiles": {
          "b.txt": "line1\r\nline2"
        }
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *in, *out;\n    int c;\n    in = fopen(\"a.txt\", \"rb\");\n    if (in == NULL) return 1;\n    out = fopen(\"b.txt\", \"wb\");\n    if (out == NULL) { fclose(in); return 1; }\n    while ((c = fgetc(in)) != EOF) fputc(c, out);\n    fclose(in);\n    fclose(out);\n    return 0;\n}\n"
  },
  {
    "id": "c18-05",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "合并两个文件",
    "desc": "按字节把 a.txt 的内容后接 b.txt 的内容，一起写入 c.txt（使用二进制读写 rb/wb，不额外添加换行；兼容空文件）。",
    "inputDesc": "无标准输入；源文件 a.txt 与 b.txt（各 0~10000 字节）",
    "outputDesc": "无标准输出；结果写入 c.txt",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "one\n",
          "b.txt": "two\n"
        },
        "checkFiles": {
          "c.txt": "one\ntwo"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "one\n",
          "b.txt": "two\n"
        },
        "checkFiles": {
          "c.txt": "one\ntwo"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "AB",
          "b.txt": "CD"
        },
        "checkFiles": {
          "c.txt": "ABCD"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "",
          "b.txt": ""
        },
        "checkFiles": {
          "c.txt": ""
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "A",
          "b.txt": ""
        },
        "checkFiles": {
          "c.txt": "A"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "a\r\n",
          "b.txt": "b"
        },
        "checkFiles": {
          "c.txt": "a\r\nb"
        }
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *out, *fp;\n    const char *names[2] = {\"a.txt\", \"b.txt\"};\n    int i, c;\n    out = fopen(\"c.txt\", \"wb\");\n    if (out == NULL) return 1;\n    for (i = 0; i < 2; i++) {\n        fp = fopen(names[i], \"rb\");\n        if (fp == NULL) { fclose(out); return 1; }\n        while ((c = fgetc(fp)) != EOF) fputc(c, out);\n        fclose(fp);\n    }\n    fclose(out);\n    return 0;\n}\n"
  },
  {
    "id": "c18-01",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "统计文件行数",
    "desc": "统计 a.txt 的行数：空文件为 0 行；行数等于 '\\n' 的数量，若文件非空且末尾不是 '\\n' 则再加 1（兼容 CRLF）。",
    "inputDesc": "无标准输入；数据在 a.txt（字节数 0~10000，可含 LF/CRLF 换行；最后一行可以没有换行）",
    "outputDesc": "行数",
    "samples": [
      {
        "in": "",
        "out": "3",
        "files": {
          "a.txt": "one\ntwo\nthree\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "3",
        "files": {
          "a.txt": "one\ntwo\nthree\n"
        }
      },
      {
        "in": "",
        "out": "2",
        "files": {
          "a.txt": "one\ntwo"
        }
      },
      {
        "in": "",
        "out": "0",
        "files": {
          "a.txt": ""
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "only"
        },
        "out": "1\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "a\r\nb\r\n"
        },
        "out": "2\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "\n"
        },
        "out": "1\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "a\n"
        },
        "out": "1\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "a\r\nb"
        },
        "out": "2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, lines = 0, last = '\\n';\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) { if (c == '\\n') lines++; last = (char)c; }\n    fclose(fp);\n    if (last != '\\n') lines++;\n    printf(\"%d\\n\", lines);\n    return 0;\n}"
  },
  {
    "id": "c18-02",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "统计文件单词数",
    "desc": "统计 a.txt 中由连续非空白字符组成的单词个数。",
    "inputDesc": "无标准输入；数据在 a.txt（字节数 0~10000，单词由 isspace 定义的空白字符分隔）",
    "outputDesc": "单词个数",
    "samples": [
      {
        "in": "",
        "out": "5",
        "files": {
          "a.txt": "hello world\nfoo bar baz\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "5",
        "files": {
          "a.txt": "hello world\nfoo bar baz\n"
        }
      },
      {
        "in": "",
        "out": "1",
        "files": {
          "a.txt": "only\n"
        }
      },
      {
        "in": "",
        "out": "0",
        "files": {
          "a.txt": "   \n\n "
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "a\tb\r\nc  d"
        },
        "out": "4\n"
      }
    ],
    "answer": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, count = 0, inword = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) {\n        if (isspace((unsigned char)c)) inword = 0;\n        else if (!inword) { inword = 1; count++; }\n    }\n    fclose(fp);\n    printf(\"%d\\n\", count);\n    return 0;\n}\n"
  },
  {
    "id": "c18-06",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "最长行的长度",
    "desc": "输出 a.txt 中最长一行的字节数（不含 LF/CRLF 行结束符）；空文件输出 0。",
    "inputDesc": "无标准输入；数据在 a.txt（字节数 0~10000，可含 LF/CRLF；行长按字节计算且不含行结束符；最后一行可以没有换行）",
    "outputDesc": "最长行的字节数（不含行结束符）",
    "samples": [
      {
        "in": "",
        "out": "6",
        "files": {
          "a.txt": "ab\nabcdef\nx\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "out": "6",
        "files": {
          "a.txt": "ab\nabcdef\nx\n"
        }
      },
      {
        "in": "",
        "out": "10",
        "files": {
          "a.txt": "no newline"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "\n\n"
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "ab\r\nabcdef\r\nx\r\n"
        },
        "out": "6\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "abc\r\nx"
        },
        "out": "3\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "ab\nabcdef"
        },
        "out": "6\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, cur = 0, best = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) {\n        if (c == '\\r') continue;\n        if (c == '\\n') { if (cur > best) best = cur; cur = 0; }\n        else cur++;\n    }\n    if (cur > best) best = cur;\n    fclose(fp);\n    printf(\"%d\\n\", best);\n    return 0;\n}\n"
  },
  {
    "id": "c18-03",
    "chapter": "第12章 文件读写与综合实战",
    "level": 2,
    "title": "文件中的第二大值",
    "desc": "a.txt 中有若干整数（用空白分隔），输出其中第二大的不同值；不存在（全部相同或只有一个数）则输出 none。",
    "inputDesc": "无标准输入；数据在 a.txt（1~1000 个整数，空白分隔，-10^9 ≤ x ≤ 10^9）",
    "outputDesc": "第二大的不同值，或 none",
    "samples": [
      {
        "in": "",
        "out": "3",
        "files": {
          "a.txt": "3 9 2 9 1\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "3 9 2 9 1\n"
        },
        "out": "3\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "5 5 5\n"
        },
        "out": "none\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "10 20\n"
        },
        "out": "10\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "0 5 0\n"
        },
        "out": "0\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "-1 -5 -3 -1\n"
        },
        "out": "-3\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "42\n"
        },
        "out": "none\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "-1 -2 -3\n"
        },
        "out": "-2\n"
      },
      {
        "in": "",
        "files": {
          "a.txt": "9 9 2 9\n"
        },
        "out": "2\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int x, max = 0, second = 0, hasMax = 0, hasSecond = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while (fscanf(fp, \"%d\", &x) == 1) {\n        if (!hasMax) {\n            max = x;\n            hasMax = 1;\n        } else if (x > max) {\n            second = max;\n            hasSecond = 1;\n            max = x;\n        } else if (x < max && (!hasSecond || x > second)) {\n            second = x;\n            hasSecond = 1;\n        }\n    }\n    if (ferror(fp)) { fclose(fp); return 1; }\n    fclose(fp);\n    if (!hasSecond) printf(\"none\\n\");\n    else printf(\"%d\\n\", second);\n    return 0;\n}\n"
  },
  {
    "id": "c12-ex01",
    "chapter": "第12章 文件读写与综合实战",
    "level": 3,
    "title": "大奖赛去极值计分排名",
    "desc": "当前目录的 a.txt 第一行给出整数 n 与 m（2 ≤ n ≤ 50，3 ≤ m ≤ 10），分别表示选手人数和评委人数；接下来 n 行，每行给出一个互不相同的整数选手编号（1 ≤ id ≤ 10^9），随后是 m 个 0.00~10.00 的实数打分（每个评分最多含两位小数）。对每位选手去掉一个最高分和一个最低分（若最高分或最低分并列，也只各去掉一个），对剩余 m-2 个分数求平均分。所有选手的评委人数相同（均为 m），因此直接按去极值后的精确总分（整数百分位单位，等价于未舍入的平均分）从高到低排名；总分相同（等价于未舍入平均分相同）时按选手编号从小到大排列，不使用 EPS 近似并列。最终得分按去极值后的平均分以 printf(\"%.2f\") 保留两位小数输出。将排名表写入当前目录的 out.txt，每行格式为“编号 最终得分”；屏幕不输出任何内容。",
    "inputDesc": "无标准输入；数据在 a.txt：第一行 n m；随后 n 行，每行一个互不相同的整数编号（1 ≤ id ≤ 10^9）和 m 个实数打分（0.00 ≤ 分数 ≤ 10.00，每个评分最多含两位小数），以空白分隔。文件行尾可为 LF 或 CRLF。",
    "outputDesc": "无标准输出；排名表写入 out.txt，共 n 行，每行“编号 最终得分”（空格分隔，得分为去极值后的平均分，按 printf(\"%.2f\") 保留两位小数）。",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "5 5\n101 8.0 9.0 9.5 8.5 10.0\n102 9.0 9.0 9.0 9.0 9.0\n103 7.5 8.0 8.5 9.0 9.5\n104 10.0 10.0 9.0 9.0 8.0\n105 8.5 8.5 8.5 9.5 9.5\n"
        },
        "checkFiles": {
          "out.txt": "104 9.33\n101 9.00\n102 9.00\n105 8.83\n103 8.50\n"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "5 5\n101 8.0 9.0 9.5 8.5 10.0\n102 9.0 9.0 9.0 9.0 9.0\n103 7.5 8.0 8.5 9.0 9.5\n104 10.0 10.0 9.0 9.0 8.0\n105 8.5 8.5 8.5 9.5 9.5\n"
        },
        "checkFiles": {
          "out.txt": "104 9.33\n101 9.00\n102 9.00\n105 8.83\n103 8.50\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "3 3\n30 7.0 9.0 8.0\n10 5.0 8.0 10.0\n20 8.0 8.0 8.0\n"
        },
        "checkFiles": {
          "out.txt": "10 8.00\n20 8.00\n30 8.00\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "2 3\n500 10 0 5\n100 1 9 3\n"
        },
        "checkFiles": {
          "out.txt": "500 5.00\n100 3.00\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "2 5\n1 10 10 10 0 0\n2 5 5 5 5 5\n"
        },
        "checkFiles": {
          "out.txt": "1 6.67\n2 5.00\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "3 3\n7 0 0 0\n3 0 0 0\n9 0 0 0\n"
        },
        "checkFiles": {
          "out.txt": "3 0.00\n7 0.00\n9 0.00\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "4 4\r\n5 10 0 5 5\r\n2 9 9 9 9\r\n8 1 2 3 4\r\n1 6 6 6 6"
        },
        "checkFiles": {
          "out.txt": "2 9.00\n1 6.00\n5 5.00\n8 2.50\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "50 10\n50 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n49 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n48 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n47 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n46 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n45 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n44 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n43 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n42 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n41 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n40 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n39 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n38 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n37 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n36 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n35 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n34 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n33 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n32 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n31 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n30 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n29 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n28 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n27 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n26 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n25 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n24 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n23 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n22 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n21 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n20 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n19 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n18 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n17 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n16 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n15 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n14 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n13 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n12 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n11 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n10 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n9 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n8 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n7 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n6 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n5 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n4 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n3 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n2 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n1 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0 8.0\n"
        },
        "checkFiles": {
          "out.txt": "1 8.00\n2 8.00\n3 8.00\n4 8.00\n5 8.00\n6 8.00\n7 8.00\n8 8.00\n9 8.00\n10 8.00\n11 8.00\n12 8.00\n13 8.00\n14 8.00\n15 8.00\n16 8.00\n17 8.00\n18 8.00\n19 8.00\n20 8.00\n21 8.00\n22 8.00\n23 8.00\n24 8.00\n25 8.00\n26 8.00\n27 8.00\n28 8.00\n29 8.00\n30 8.00\n31 8.00\n32 8.00\n33 8.00\n34 8.00\n35 8.00\n36 8.00\n37 8.00\n38 8.00\n39 8.00\n40 8.00\n41 8.00\n42 8.00\n43 8.00\n44 8.00\n45 8.00\n46 8.00\n47 8.00\n48 8.00\n49 8.00\n50 8.00\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "2 8\n2 0 1.00 0.16 0.17 0.17 0.17 0.17 0.17\n1 0 1.00 0.16 0.16 0.17 0.17 0.17 0.17\n"
        },
        "checkFiles": {
          "out.txt": "2 0.17\n1 0.17\n"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "2 3\n1000000000 5 5 5\n1 5 5 5\n"
        },
        "checkFiles": {
          "out.txt": "1 5.00\n1000000000 5.00\n"
        }
      }
    ],
    "answer": "#include <stdio.h>\n\ntypedef struct {\n    int id;\n    long long trimmed;\n} Contestant;\n\nint main(void)\n{\n    FILE *in = fopen(\"a.txt\", \"r\");\n    FILE *out;\n    int n, m, i, j;\n    double avg;\n    Contestant c[50];\n    if (in == NULL) return 1;\n    if (fscanf(in, \"%d %d\", &n, &m) != 2) {\n        fclose(in);\n        return 1;\n    }\n    if (n < 2 || n > 50 || m < 3 || m > 10) {\n        fclose(in);\n        return 1;\n    }\n    for (i = 0; i < n; i++) {\n        int id;\n        double x;\n        long long sum = 0, maxv = -1, minv = 1001, v;\n        if (fscanf(in, \"%d\", &id) != 1) {\n            fclose(in);\n            return 1;\n        }\n        if (id < 1 || id > 1000000000) {\n            fclose(in);\n            return 1;\n        }\n        for (j = 0; j < m; j++) {\n            if (fscanf(in, \"%lf\", &x) != 1) {\n                fclose(in);\n                return 1;\n            }\n            v = (long long)(x * 100.0 + 0.5);\n            if (v < 0 || v > 1000) {\n                fclose(in);\n                return 1;\n            }\n            sum += v;\n            if (v > maxv) maxv = v;\n            if (v < minv) minv = v;\n        }\n        c[i].id = id;\n        c[i].trimmed = sum - maxv - minv;\n    }\n    if (fclose(in) != 0) return 1;\n    for (i = 0; i < n - 1; i++) {\n        for (j = 0; j < n - 1 - i; j++) {\n            int swap = 0;\n            if (c[j].trimmed < c[j + 1].trimmed) {\n                swap = 1;\n            } else if (c[j].trimmed == c[j + 1].trimmed && c[j].id > c[j + 1].id) {\n                swap = 1;\n            }\n            if (swap) {\n                Contestant tmp = c[j];\n                c[j] = c[j + 1];\n                c[j + 1] = tmp;\n            }\n        }\n    }\n    out = fopen(\"out.txt\", \"w\");\n    if (out == NULL) return 1;\n    for (i = 0; i < n; i++) {\n        avg = (double)c[i].trimmed / (100.0 * (m - 2));\n        if (fprintf(out, \"%d %.2f\\n\", c[i].id, avg) < 0) {\n            fclose(out);\n            return 1;\n        }\n    }\n    if (fclose(out) != 0) return 1;\n    return 0;\n}\n"
  },
  {
    "id": "c12-ex02",
    "chapter": "第12章 文件读写与综合实战",
    "level": 3,
    "title": "文本关键词行检索",
    "desc": "从标准输入读入一个不含空白的 ASCII 关键词 kw（区分大小写），逐行读取当前目录的 a.txt，把所有包含子串 kw 的行按原顺序写入当前目录的 out.txt（每行以 LF 换行符结尾，且不保留行尾的 CR），并在标准输出打印匹配到的行数。若没有匹配或 a.txt 为空，标准输出 0 且 out.txt 为空文件。",
    "inputDesc": "标准输入一行：ASCII 关键词 kw（长度 1~32，不含空白字符，区分大小写）。文件输入：当前目录 a.txt（可为空文件；每行长度 0~250 字节，行尾支持 LF 或 CRLF，最后一行可以没有换行符）。",
    "outputDesc": "标准输出一行：匹配到的行数（整数）。文件输出：out.txt 按原顺序保存所有匹配行，每行以 LF 结尾且不保留行尾 CR；无匹配时 out.txt 为空文件。",
    "samples": [
      {
        "in": "error\n",
        "files": {
          "a.txt": "info start\nerror: disk full\nwarning: slow\nError: case\nerror: retry\n"
        },
        "out": "2\n",
        "checkFiles": {
          "out.txt": "error: disk full\nerror: retry\n"
        }
      }
    ],
    "tests": [
      {
        "in": "error\n",
        "files": {
          "a.txt": "info start\nerror: disk full\nwarning: slow\nError: case\nerror: retry\n"
        },
        "out": "2\n",
        "checkFiles": {
          "out.txt": "error: disk full\nerror: retry\n"
        }
      },
      {
        "in": "aa\n",
        "files": {
          "a.txt": "aaaa\naa\nbab\n"
        },
        "out": "2\n",
        "checkFiles": {
          "out.txt": "aaaa\naa\n"
        }
      },
      {
        "in": "Error\n",
        "files": {
          "a.txt": "error line\nERROR\n"
        },
        "out": "0\n",
        "checkFiles": {
          "out.txt": ""
        }
      },
      {
        "in": "xyz\n",
        "files": {
          "a.txt": "hello\nworld\n"
        },
        "out": "0\n",
        "checkFiles": {
          "out.txt": ""
        }
      },
      {
        "in": "a\n",
        "files": {
          "a.txt": ""
        },
        "out": "0\n",
        "checkFiles": {
          "out.txt": ""
        }
      },
      {
        "in": "key\n",
        "files": {
          "a.txt": "key one\r\nnope\r\nkey two\r\nlast key"
        },
        "out": "3\n",
        "checkFiles": {
          "out.txt": "key one\nkey two\nlast key\n"
        }
      },
      {
        "in": "x\n",
        "files": {
          "a.txt": "x\n\naxb\n x\n"
        },
        "out": "3\n",
        "checkFiles": {
          "out.txt": "x\naxb\n x\n"
        }
      },
      {
        "in": "ABCDEFGHIJKLMNOPQRSTUVWXYZ012345\n",
        "files": {
          "a.txt": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaABCDEFGHIJKLMNOPQRSTUVWXYZ012345\naaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\n"
        },
        "out": "1\n",
        "checkFiles": {
          "out.txt": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaABCDEFGHIJKLMNOPQRSTUVWXYZ012345\n"
        }
      },
      {
        "in": "a,b\n",
        "files": {
          "a.txt": "x a,b y\na b\n"
        },
        "out": "1\n",
        "checkFiles": {
          "out.txt": "x a,b y\n"
        }
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char kw[40];\n    char line[260];\n    int len, count = 0;\n    FILE *in, *out;\n    if (fgets(kw, sizeof kw, stdin) == NULL) return 0;\n    len = (int)strlen(kw);\n    while (len > 0 && (kw[len - 1] == '\\n' || kw[len - 1] == '\\r')) {\n        kw[len - 1] = '\\0';\n        len--;\n    }\n    in = fopen(\"a.txt\", \"rb\");\n    if (in == NULL) return 1;\n    out = fopen(\"out.txt\", \"wb\");\n    if (out == NULL) {\n        fclose(in);\n        return 1;\n    }\n    while (fgets(line, sizeof line, in) != NULL) {\n        int ll = (int)strlen(line);\n        while (ll > 0 && (line[ll - 1] == '\\n' || line[ll - 1] == '\\r')) {\n            line[ll - 1] = '\\0';\n            ll--;\n        }\n        if (strstr(line, kw) != NULL) {\n            count++;\n            if (fputs(line, out) == EOF || fputc('\\n', out) == EOF) {\n                fclose(in);\n                fclose(out);\n                return 1;\n            }\n        }\n    }\n    if (ferror(in)) {\n        fclose(in);\n        fclose(out);\n        return 1;\n    }\n    if (fclose(in) != 0) {\n        fclose(out);\n        return 1;\n    }\n    if (fclose(out) != 0) return 1;\n    printf(\"%d\\n\", count);\n    return 0;\n}\n"
  },
  {
    "id": "c18-04",
    "chapter": "第12章 文件读写与综合实战",
    "level": 3,
    "title": "把文件内容逆序写入",
    "desc": "读入 a.txt 的全部字节，按字节逆序后写入 b.txt（使用二进制读写 rb/wb；CRLF 也逐字节反转）。提示：可用 fseek/ftell 获取长度，malloc 分配缓冲区，fread/fputc 处理。",
    "inputDesc": "无标准输入；源文件 a.txt（字节数 0~100000，逐字节逆序；CRLF 也逐字节反转）",
    "outputDesc": "无标准输出；结果写入 b.txt",
    "samples": [
      {
        "in": "",
        "files": {
          "a.txt": "abc\n"
        },
        "checkFiles": {
          "b.txt": "\ncba"
        }
      }
    ],
    "tests": [
      {
        "in": "",
        "files": {
          "a.txt": "abc\n"
        },
        "checkFiles": {
          "b.txt": "\ncba"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "12345"
        },
        "checkFiles": {
          "b.txt": "54321"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": ""
        },
        "checkFiles": {
          "b.txt": ""
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "x"
        },
        "checkFiles": {
          "b.txt": "x"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij"
        },
        "checkFiles": {
          "b.txt": "jihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcbajihgfedcba"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "ab\r\ncd"
        },
        "checkFiles": {
          "b.txt": "dc\n\rba"
        }
      },
      {
        "in": "",
        "files": {
          "a.txt": "Abc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\nAbc123!@#\n"
        },
        "checkFiles": {
          "b.txt": "\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA\n#@!321cbA"
        }
      }
    ],
    "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    FILE *in, *out;\n    long size, i;\n    char *buf = NULL;\n    in = fopen(\"a.txt\", \"rb\");\n    if (in == NULL) return 1;\n    if (fseek(in, 0, SEEK_END) != 0) { fclose(in); return 1; }\n    size = ftell(in);\n    if (size < 0) { fclose(in); return 1; }\n    if (fseek(in, 0, SEEK_SET) != 0) { fclose(in); return 1; }\n    if (size > 0) {\n        buf = (char *)malloc((size_t)size);\n        if (buf == NULL) { fclose(in); return 1; }\n        if (fread(buf, 1, (size_t)size, in) != (size_t)size) {\n            free(buf);\n            fclose(in);\n            return 1;\n        }\n    }\n    if (fclose(in) != 0) { free(buf); return 1; }\n    out = fopen(\"b.txt\", \"wb\");\n    if (out == NULL) { free(buf); return 1; }\n    for (i = size - 1; i >= 0; i--) {\n        if (fputc((unsigned char)buf[i], out) == EOF) {\n            free(buf);\n            fclose(out);\n            return 1;\n        }\n    }\n    free(buf);\n    if (fclose(out) != 0) return 1;\n    return 0;\n}\n"
  }
];

// 对外只给题面（不含答案与隐藏用例）
function publicList() {
  return problems.map((p) => ({
    id: p.id, chapter: p.chapter, level: p.level || 1, title: p.title, desc: p.desc,
    inputDesc: p.inputDesc, outputDesc: p.outputDesc, samples: p.samples,
  }));
}

function getProblem(id) {
  return problems.find((p) => p.id === id) || null;
}

module.exports = { problems, publicList, getProblem };
