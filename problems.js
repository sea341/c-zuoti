// C 语言练习题库
// 数据结构：id / chapter（章节）/ title / desc / inputDesc / outputDesc / samples / tests / answer
// tests 里的 in 是标准输入，out 是期望输出；文件题用 files 准备输入文件、checkFiles 校验输出文件
const problems = [
  {
    "id": "c1-01",
    "chapter": "第1章 顺序结构",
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
    "chapter": "第1章 顺序结构",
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
    "chapter": "第1章 顺序结构",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    double r;\n    scanf(\"%lf\", &r);\n    printf(\"%.2f\\n\", 3.14159 * r * r);\n    return 0;\n}\n"
  },
  {
    "id": "c1-04",
    "chapter": "第1章 顺序结构",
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
    "chapter": "第2章 分支结构",
    "title": "判断奇偶",
    "desc": "读入一个整数，是奇数输出 odd，偶数输出 even。",
    "inputDesc": "一个整数 n",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    if (n % 2 != 0)\n        printf(\"odd\\n\");\n    else\n        printf(\"even\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c2-02",
    "chapter": "第2章 分支结构",
    "title": "三个数的最大值",
    "desc": "读入三个整数，输出其中最大的一个。",
    "inputDesc": "一行三个整数",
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
    "chapter": "第2章 分支结构",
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
    "chapter": "第2章 分支结构",
    "title": "闰年判断",
    "desc": "判断某年是否为闰年：能被 4 整除但不能被 100 整除，或能被 400 整除。是输出 yes，否则 no。",
    "inputDesc": "一个整数年份 y",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int y;\n    scanf(\"%d\", &y);\n    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)\n        printf(\"yes\\n\");\n    else\n        printf(\"no\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c3-01",
    "chapter": "第3章 循环结构",
    "title": "1 到 N 求和",
    "desc": "读入正整数 N，计算 1+2+…+N。",
    "inputDesc": "一个正整数 N（N ≤ 100000）",
    "outputDesc": "和",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long sum = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) sum += i;\n    printf(\"%lld\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c3-02",
    "chapter": "第3章 循环结构",
    "title": "打印 1 到 N",
    "desc": "读入正整数 N，按从小到大输出 1 到 N，每个数占一行。",
    "inputDesc": "一个正整数 N（N ≤ 1000）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) printf(\"%d\\n\", i);\n    return 0;\n}\n"
  },
  {
    "id": "c3-03",
    "chapter": "第3章 循环结构",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long f = 1;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) f *= i;\n    printf(\"%lld\\n\", f);\n    return 0;\n}\n"
  },
  {
    "id": "c3-04",
    "chapter": "第3章 循环结构",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, sum = 0;\n    scanf(\"%d\", &n);\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c3-05",
    "chapter": "第3章 循环结构",
    "title": "统计 3 或 5 的倍数",
    "desc": "统计 1 到 N 中能被 3 或 5 整除的整数个数。",
    "inputDesc": "一个正整数 N（N ≤ 100000）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, c = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++)\n        if (i % 3 == 0 || i % 5 == 0) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c4-01",
    "chapter": "第4章 数组",
    "title": "数组最大值",
    "desc": "先读入整数 n，再读入 n 个整数，输出其中的最大值。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], max;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    max = a[0];\n    for (i = 1; i < n; i++)\n        if (a[i] > max) max = a[i];\n    printf(\"%d\\n\", max);\n    return 0;\n}\n"
  },
  {
    "id": "c4-02",
    "chapter": "第4章 数组",
    "title": "逆序输出",
    "desc": "读入 n 个整数，按相反顺序输出，数字之间用一个空格分隔。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = n - 1; i >= 0; i--) {\n        printf(\"%d\", a[i]);\n        if (i > 0) printf(\" \");\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c4-03",
    "chapter": "第4章 数组",
    "title": "冒泡排序",
    "desc": "读入 n 个整数，按从小到大排序后输出，数字之间用一个空格分隔。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, t, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j] > a[j + 1]) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) {\n        printf(\"%d\", a[i]);\n        if (i < n - 1) printf(\" \");\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c4-04",
    "chapter": "第4章 数组",
    "title": "大于平均值的个数",
    "desc": "读入 n 个整数，统计其中严格大于平均值的数的个数（平均值按实数计算）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], c = 0;\n    double sum = 0, avg;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) { scanf(\"%d\", &a[i]); sum += a[i]; }\n    avg = sum / n;\n    for (i = 0; i < n; i++)\n        if (a[i] > avg) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c5-01",
    "chapter": "第5章 函数",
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
    "id": "c5-02",
    "chapter": "第5章 函数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint gcd(int a, int b)\n{\n    while (b != 0) {\n        int t = a % b;\n        a = b;\n        b = t;\n    }\n    return a;\n}\n\nint main(void)\n{\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", gcd(a, b));\n    return 0;\n}\n"
  },
  {
    "id": "c5-03",
    "chapter": "第5章 函数",
    "title": "斐波那契数列",
    "desc": "写一个函数求斐波那契数列第 N 项（前两项为 1，1）。",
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
    "id": "c6-01",
    "chapter": "第6章 字符串",
    "title": "求字符串长度",
    "desc": "读入一个不含空格的字符串，不用 strlen，自己算长度并输出。",
    "inputDesc": "一个不含空格的字符串（长度 ≤ 100）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i = 0;\n    scanf(\"%s\", s);\n    while (s[i] != '\\0') i++;\n    printf(\"%d\\n\", i);\n    return 0;\n}\n"
  },
  {
    "id": "c6-02",
    "chapter": "第6章 字符串",
    "title": "统计字母个数",
    "desc": "读入一个不含空格的字符串，统计其中英文字母的个数。",
    "inputDesc": "一个不含空格的字符串（长度 ≤ 100）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i, c = 0;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++)\n        if ((s[i] >= 'a' && s[i] <= 'z') || (s[i] >= 'A' && s[i] <= 'Z')) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n"
  },
  {
    "id": "c6-03",
    "chapter": "第6章 字符串",
    "title": "字符串反转",
    "desc": "读入一个不含空格的字符串，输出反转后的字符串。",
    "inputDesc": "一个不含空格的字符串（长度 ≤ 100）",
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
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char s[101];\n    int i, n;\n    scanf(\"%s\", s);\n    n = (int)strlen(s);\n    for (i = n - 1; i >= 0; i--) putchar(s[i]);\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "id": "c6-04",
    "chapter": "第6章 字符串",
    "title": "回文判断",
    "desc": "读入一个不含空格的字符串，判断是否为回文。是输出 yes，否则 no。",
    "inputDesc": "一个不含空格的字符串（长度 ≤ 100）",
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
    "id": "c7-01",
    "chapter": "第7章 嵌套循环",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) {\n            if (j > 1) printf(\" \");\n            printf(\"%d*%d=%d\", j, i, i * j);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-02",
    "chapter": "第7章 嵌套循环",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) putchar('*');\n        putchar('\\n');\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-03",
    "chapter": "第7章 嵌套循环",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= n - i + 1; j++) putchar('*');\n        putchar('\\n');\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-04",
    "chapter": "第7章 嵌套循环",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) {\n            if (j > 1) printf(\" \");\n            printf(\"%d\", j);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c7-05",
    "chapter": "第7章 嵌套循环",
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
    "id": "c8-01",
    "chapter": "第8章 文件读写",
    "title": "从文件读整数求和",
    "desc": "文件 a.txt 中有若干整数（用空格或换行分隔）。打开 a.txt，读出全部整数并输出它们的和。文件打不开时返回 1。",
    "inputDesc": "无标准输入；数据在程序当前目录的 a.txt 中",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int a, sum = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while (fscanf(fp, \"%d\", &a) == 1)\n        sum += a;\n    fclose(fp);\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c8-02",
    "chapter": "第8章 文件读写",
    "title": "从文件读整数求最大值",
    "desc": "a.txt 中有若干整数。读出全部整数，输出其中最大的一个。",
    "inputDesc": "无标准输入；数据在 a.txt 中（至少一个整数）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int a, max, first = 1;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while (fscanf(fp, \"%d\", &a) == 1) {\n        if (first) { max = a; first = 0; }\n        else if (a > max) max = a;\n    }\n    fclose(fp);\n    printf(\"%d\\n\", max);\n    return 0;\n}\n"
  },
  {
    "id": "c8-03",
    "chapter": "第8章 文件读写",
    "title": "统计文件中的非空白字符",
    "desc": "统计 a.txt 中非空白字符（不含空格、制表符、换行）的个数。",
    "inputDesc": "无标准输入；数据在 a.txt 中",
    "outputDesc": "非空白字符个数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, n = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) {\n        if (c != ' ' && c != '\\t' && c != '\\n' && c != '\\r') n++;\n    }\n    fclose(fp);\n    printf(\"%d\\n\", n);\n    return 0;\n}\n"
  },
  {
    "id": "c8-04",
    "chapter": "第8章 文件读写",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int n, i;\n    scanf(\"%d\", &n);\n    fp = fopen(\"out.txt\", \"w\");\n    if (fp == NULL) return 1;\n    for (i = 1; i <= n; i++)\n        fprintf(fp, \"%d\\n\", i);\n    fclose(fp);\n    return 0;\n}\n"
  },
  {
    "id": "c8-05",
    "chapter": "第8章 文件读写",
    "title": "把偶数写入文件",
    "desc": "a.txt 中有若干整数。读出它们，把其中的偶数按原顺序写入 out.txt，每个一行。",
    "inputDesc": "无标准输入；数据在 a.txt 中",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *in, *out;\n    int a;\n    in = fopen(\"a.txt\", \"r\");\n    if (in == NULL) return 1;\n    out = fopen(\"out.txt\", \"w\");\n    if (out == NULL) { fclose(in); return 1; }\n    while (fscanf(in, \"%d\", &a) == 1)\n        if (a % 2 == 0) fprintf(out, \"%d\\n\", a);\n    fclose(in);\n    fclose(out);\n    return 0;\n}\n"
  },
  {
    "id": "c8-06",
    "chapter": "第8章 文件读写",
    "title": "复制文件",
    "desc": "把 a.txt 的内容原样复制到 b.txt（逐字符复制，不改变内容）。",
    "inputDesc": "无标准输入；源文件为 a.txt",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *in, *out;\n    int c;\n    in = fopen(\"a.txt\", \"r\");\n    if (in == NULL) return 1;\n    out = fopen(\"b.txt\", \"w\");\n    if (out == NULL) { fclose(in); return 1; }\n    while ((c = fgetc(in)) != EOF) fputc(c, out);\n    fclose(in);\n    fclose(out);\n    return 0;\n}\n"
  },
  {
    "id": "c9-01",
    "chapter": "第9章 二维数组",
    "title": "矩阵转置",
    "desc": "读入一个 n×n 矩阵，输出它的转置（行变列、列变行）。每行数字之间一个空格。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 10）；接下来 n 行，每行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[10][10];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++)\n            scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", a[j][i]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c9-02",
    "chapter": "第9章 二维数组",
    "title": "矩阵各行求和",
    "desc": "读入 n 行 m 列的矩阵，输出每一行元素的和，每行一个结果。",
    "inputDesc": "第一行 n m（1 ≤ n,m ≤ 10）；接下来 n 行，每行 m 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j, a, sum;\n    scanf(\"%d %d\", &n, &m);\n    for (i = 0; i < n; i++) {\n        sum = 0;\n        for (j = 0; j < m; j++) {\n            scanf(\"%d\", &a);\n            sum += a;\n        }\n        printf(\"%d\\n\", sum);\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c9-03",
    "chapter": "第9章 二维数组",
    "title": "矩阵最大值与位置",
    "desc": "读入 n 行 m 列矩阵，输出最大值以及它所在的行和列（行列从 1 开始；有多个最大值时取最先出现的）。",
    "inputDesc": "第一行 n m；接下来 n 行，每行 m 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j, a, max, ri = 1, rj = 1, first = 1;\n    scanf(\"%d %d\", &n, &m);\n    for (i = 1; i <= n; i++)\n        for (j = 1; j <= m; j++) {\n            scanf(\"%d\", &a);\n            if (first || a > max) { max = a; ri = i; rj = j; first = 0; }\n        }\n    printf(\"%d %d %d\\n\", max, ri, rj);\n    return 0;\n}\n"
  },
  {
    "id": "c9-04",
    "chapter": "第9章 二维数组",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[15][15];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        a[i][0] = 1;\n        a[i][i] = 1;\n        for (j = 1; j < i; j++)\n            a[i][j] = a[i - 1][j - 1] + a[i - 1][j];\n    }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j <= i; j++) {\n            if (j) printf(\" \");\n            printf(\"%d\", a[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
  },
  {
    "id": "c10-01",
    "chapter": "第10章 指针",
    "title": "用指针遍历数组求和",
    "desc": "读入 n 个整数，用指针遍历数组求它们的和（不要用下标 a[i] 访问）。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；第二行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], *p, sum = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (p = a; p < a + n; p++) sum += *p;\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    "id": "c10-02",
    "chapter": "第10章 指针",
    "title": "用指针交换两个数",
    "desc": "读入两个整数，用指针作为参数的交换函数把它们互换后输出。",
    "inputDesc": "一行两个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nvoid swap(int *x, int *y)\n{\n    int t = *x;\n    *x = *y;\n    *y = t;\n}\n\nint main(void)\n{\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    swap(&a, &b);\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}\n"
  },
  {
    "id": "c10-03",
    "chapter": "第10章 指针",
    "title": "用指针求字符串长度",
    "desc": "读入一个不含空格的字符串，用指针遍历求长度（不用 strlen）。",
    "inputDesc": "一个不含空格的字符串（长度 ≤ 100）",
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
        "in": "Hello\n",
        "out": "5\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    char *p;\n    scanf(\"%s\", s);\n    p = s;\n    while (*p != '\\0') p++;\n    printf(\"%d\\n\", (int)(p - s));\n    return 0;\n}\n"
  },
  {
    "id": "c10-04",
    "chapter": "第10章 指针",
    "title": "用指针逆序输出数组",
    "desc": "读入 n 个整数，用指针从后往前遍历，逆序输出，数字之间一个空格。",
    "inputDesc": "第一行 n；第二行 n 个整数",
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
        "in": "2\n-1 -2\n",
        "out": "-2 -1\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a[100], *p;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (p = a + n - 1; p >= a; p--) {\n        printf(\"%d\", *p);\n        if (p > a) printf(\" \");\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c11-01",
    "chapter": "第11章 结构体",
    "title": "学生成绩排序",
    "desc": "读入 n 名学生（姓名与分数），按分数从高到低输出，分数相同保持输入顺序。",
    "inputDesc": "第一行 n（1 ≤ n ≤ 100）；接下来 n 行，每行「姓名 分数」",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct stu { char name[21]; int score; };\n\nint main(void)\n{\n    int n, i, j;\n    struct stu a[100], t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %d\", a[i].name, &a[i].score);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j].score < a[j + 1].score) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) printf(\"%s %d\\n\", a[i].name, a[i].score);\n    return 0;\n}\n"
  },
  {
    "id": "c11-02",
    "chapter": "第11章 结构体",
    "title": "平均分与最高分",
    "desc": "读入 n 名学生成绩，输出平均分（保留一位小数）和最高分学生的姓名；最高分并列时取最先出现的。",
    "inputDesc": "第一行 n；接下来 n 行，每行「姓名 分数」",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct stu { char name[21]; int score; };\n\nint main(void)\n{\n    int n, i, sum = 0, best = 0;\n    struct stu a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%s %d\", a[i].name, &a[i].score);\n        sum += a[i].score;\n        if (i == 0 || a[i].score > a[best].score) best = i;\n    }\n    printf(\"avg=%.1f top=%s\\n\", (double)sum / n, a[best].name);\n    return 0;\n}\n"
  },
  {
    "id": "c11-03",
    "chapter": "第11章 结构体",
    "title": "按学号查找姓名",
    "desc": "读入 n 条「学号 姓名」记录，再读入学号，输出对应姓名；找不到输出 not found。",
    "inputDesc": "第一行 n；接下来 n 行，每行「学号 姓名」；最后一行一个学号",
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
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nstruct stu { char id[21]; char name[21]; };\n\nint main(void)\n{\n    int n, i, found = 0;\n    char key[21];\n    struct stu a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %s\", a[i].id, a[i].name);\n    scanf(\"%s\", key);\n    for (i = 0; i < n; i++)\n        if (strcmp(a[i].id, key) == 0) { printf(\"%s\\n\", a[i].name); found = 1; break; }\n    if (!found) printf(\"not found\\n\");\n    return 0;\n}\n"
  },
  {
    "id": "c12-01",
    "chapter": "第12章 递归",
    "title": "递归求阶乘",
    "desc": "用递归函数求 N!（N 的阶乘）。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 12）",
    "outputDesc": "N!",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nlong long fact(int n)\n{\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%lld\\n\", fact(n));\n    return 0;\n}\n"
  },
  {
    "id": "c12-02",
    "chapter": "第12章 递归",
    "title": "递归求斐波那契",
    "desc": "用递归函数求斐波那契数列第 N 项（前两项为 1，1）。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 30）",
    "outputDesc": "第 N 项",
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
        "in": "30\n",
        "out": "832040\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint fib(int n)\n{\n    if (n <= 2) return 1;\n    return fib(n - 1) + fib(n - 2);\n}\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", fib(n));\n    return 0;\n}\n"
  },
  {
    "id": "c12-03",
    "chapter": "第12章 递归",
    "title": "递归求最大公约数",
    "desc": "用递归实现欧几里得算法，求两个正整数的最大公约数。",
    "inputDesc": "一行两个正整数 a b",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint gcd(int a, int b)\n{\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint main(void)\n{\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", gcd(a, b));\n    return 0;\n}\n"
  },
  {
    "id": "c12-04",
    "chapter": "第12章 递归",
    "title": "递归求 1 到 N 之和",
    "desc": "用递归函数求 1+2+…+N。",
    "inputDesc": "一个正整数 N（1 ≤ N ≤ 1000）",
    "outputDesc": "和",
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
        "in": "10\n",
        "out": "55\n"
      }
    ],
    "answer": "#include <stdio.h>\n\nint sum_to(int n)\n{\n    if (n <= 1) return 1;\n    return n + sum_to(n - 1);\n}\n\nint main(void)\n{\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", sum_to(n));\n    return 0;\n}\n"
  },
  {
    "id": "c13-01",
    "chapter": "第13章 综合循环",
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
    "id": "c13-02",
    "chapter": "第13章 综合循环",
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
    "id": "c13-03",
    "chapter": "第13章 综合循环",
    "title": "最大公约数与最小公倍数",
    "desc": "读入两个正整数，输出它们的最大公约数和最小公倍数，空格分隔。",
    "inputDesc": "一行两个正整数 a b",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long a, b, x, y, t;\n    scanf(\"%lld %lld\", &a, &b);\n    x = a; y = b;\n    while (y != 0) { t = x % y; x = y; y = t; }\n    printf(\"%lld %lld\\n\", x, a / x * b);\n    return 0;\n}"
  },
  {
    "id": "c13-04",
    "chapter": "第13章 综合循环",
    "title": "质因数分解",
    "desc": "读入一个大于 1 的整数，按从小到大的顺序输出它的质因数，每个因子单独输出一行。",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 2; i * i <= n; i++)\n        while (n % i == 0) { printf(\"%d\\n\", i); n /= i; }\n    if (n > 1) printf(\"%d\\n\", n);\n    return 0;\n}"
  },
  {
    "id": "c13-05",
    "chapter": "第13章 综合循环",
    "title": "逆序输出整数",
    "desc": "读入一个正整数，把它倒过来输出（去掉前导零，例如 1230 输出 321，100 输出 1）。",
    "inputDesc": "一个正整数 n（n ≤ 10^9）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n, rev = 0;\n    scanf(\"%lld\", &n);\n    while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n    printf(\"%lld\\n\", rev);\n    return 0;\n}"
  },
  {
    "id": "c13-06",
    "chapter": "第13章 综合循环",
    "title": "回文数判断",
    "desc": "判断一个正整数是不是回文数（正着读和反着读一样）。是输出 yes，否则 no。",
    "inputDesc": "一个正整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n, m, rev = 0;\n    scanf(\"%lld\", &n);\n    m = n;\n    while (m > 0) { rev = rev * 10 + m % 10; m /= 10; }\n    printf(rev == n ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c13-07",
    "chapter": "第13章 综合循环",
    "title": "累加到超过 N",
    "desc": "求最小的 n，使得 1+2+…+n 大于 N。",
    "inputDesc": "一个正整数 N（N ≤ 10^9）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n, k = 0, s = 0;\n    scanf(\"%lld\", &n);\n    while (s <= n) { k++; s += k; }\n    printf(\"%lld\\n\", k);\n    return 0;\n}"
  },
  {
    "id": "c13-08",
    "chapter": "第13章 综合循环",
    "title": "统计正数负数零",
    "desc": "读入 n 个整数，统计其中正数、负数和零的个数，空格分隔输出。",
    "inputDesc": "第一行 n；第二行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, a, p = 0, m = 0, z = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &a);\n        if (a > 0) p++;\n        else if (a < 0) m++;\n        else z++;\n    }\n    printf(\"%d %d %d\\n\", p, m, z);\n    return 0;\n}"
  },
  {
    "id": "c14-01",
    "chapter": "第14章 字符串进阶",
    "title": "大小写互换",
    "desc": "读入一个不含空格的字符串，把大写字母改成小写、小写改成大写后输出。",
    "inputDesc": "一个不含空格的字符串",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) {\n        if (s[i] >= 'a' && s[i] <= 'z') s[i] = s[i] - 'a' + 'A';\n        else if (s[i] >= 'A' && s[i] <= 'Z') s[i] = s[i] - 'A' + 'a';\n    }\n    printf(\"%s\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c14-02",
    "chapter": "第14章 字符串进阶",
    "title": "统计单词个数",
    "desc": "读入一行文本（可能含空格），统计其中由连续非空格字符组成的单词个数。",
    "inputDesc": "一行文本（长度 ≤ 200）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char line[201];\n    int i, count = 0, inword = 0;\n    fgets(line, sizeof(line), stdin);\n    for (i = 0; line[i] != '\\0'; i++) {\n        if (line[i] == ' ' || line[i] == '\\n' || line[i] == '\\t') inword = 0;\n        else if (!inword) { inword = 1; count++; }\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}"
  },
  {
    "id": "c14-03",
    "chapter": "第14章 字符串进阶",
    "title": "删除指定字符",
    "desc": "读入一个不含空格的字符串和一个字符，删除字符串中所有该字符后输出。",
    "inputDesc": "第一行字符串；第二行一个字符",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101], c;\n    int i;\n    scanf(\"%s\", s);\n    scanf(\" %c\", &c);\n    for (i = 0; s[i] != '\\0'; i++)\n        if (s[i] != c) putchar(s[i]);\n    putchar('\\n');\n    return 0;\n}"
  },
  {
    "id": "c14-04",
    "chapter": "第14章 字符串进阶",
    "title": "字符替换",
    "desc": "读入一个不含空格的字符串，把其中所有小写字母 a 替换成 * 后输出。",
    "inputDesc": "一个不含空格的字符串",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) if (s[i] == 'a') s[i] = '*';\n    printf(\"%s\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c14-05",
    "chapter": "第14章 字符串进阶",
    "title": "字符串拼接",
    "desc": "读入两个不含空格的字符串，把它们连接成一个后输出（不要用 strcat）。",
    "inputDesc": "两行，各一个字符串",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char a[101], b[101], c[202];\n    int i = 0, j = 0;\n    scanf(\"%s\", a);\n    scanf(\"%s\", b);\n    while (a[i] != '\\0') { c[i] = a[i]; i++; }\n    while (b[j] != '\\0') c[i++] = b[j++];\n    c[i] = '\\0';\n    printf(\"%s\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c14-06",
    "chapter": "第14章 字符串进阶",
    "title": "统计元音字母",
    "desc": "统计字符串中元音字母（a e i o u，不分大小写）的个数。",
    "inputDesc": "一个不含空格的字符串",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[101];\n    int i, c = 0;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) {\n        char ch = s[i];\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' ||\n            ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') c++;\n    }\n    printf(\"%d\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c14-07",
    "chapter": "第14章 字符串进阶",
    "title": "首字母大写",
    "desc": "读入一行英文，把每个单词的首字母改成大写、其余字母改成小写后输出。",
    "inputDesc": "一行英文（长度 ≤ 200）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char line[201];\n    int i, newword = 1;\n    fgets(line, sizeof(line), stdin);\n    for (i = 0; line[i] != '\\0'; i++) {\n        char ch = line[i];\n        if (ch == ' ' || ch == '\\n') { newword = 1; putchar(ch == '\\n' ? '\\n' : ' '); continue; }\n        if (newword) {\n            if (ch >= 'a' && ch <= 'z') ch = ch - 'a' + 'A';\n            newword = 0;\n        } else if (ch >= 'A' && ch <= 'Z') ch = ch - 'A' + 'a';\n        putchar(ch);\n    }\n    return 0;\n}"
  },
  {
    "id": "c15-01",
    "chapter": "第15章 排序与查找",
    "title": "选择排序",
    "desc": "读入 n 个整数，用选择排序按从小到大排序后输出，数字之间一个空格。",
    "inputDesc": "第一行 n；第二行 n 个整数",
    "outputDesc": "升序序列",
    "samples": [
      {
        "in": "5\n5 3 1 4 2\n",
        "out": "1 2 3 4 5"
      }
    ],
    "tests": [
      {
        "in": "5\n5 3 1 4 2\n",
        "out": "1 2 3 4 5"
      },
      {
        "in": "1\n7\n",
        "out": "7"
      },
      {
        "in": "4\n2 2 1 1\n",
        "out": "1 1 2 2"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, k, t, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++) if (a[j] < a[k]) k = j;\n        if (k != i) { t = a[i]; a[i] = a[k]; a[k] = t; }\n    }\n    for (i = 0; i < n; i++) { if (i) printf(\" \"); printf(\"%d\", a[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c15-02",
    "chapter": "第15章 排序与查找",
    "title": "插入排序",
    "desc": "读入 n 个整数，用插入排序按从小到大排序后输出，数字之间一个空格。",
    "inputDesc": "第一行 n；第二行 n 个整数",
    "outputDesc": "升序序列",
    "samples": [
      {
        "in": "5\n5 3 1 4 2\n",
        "out": "1 2 3 4 5"
      }
    ],
    "tests": [
      {
        "in": "5\n5 3 1 4 2\n",
        "out": "1 2 3 4 5"
      },
      {
        "in": "3\n9 9 8\n",
        "out": "8 9 9"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, key, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 1; i < n; i++) {\n        key = a[i];\n        j = i - 1;\n        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = key;\n    }\n    for (i = 0; i < n; i++) { if (i) printf(\" \"); printf(\"%d\", a[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c15-03",
    "chapter": "第15章 排序与查找",
    "title": "二分查找",
    "desc": "读入一个升序数组和一个待查找的数，输出它的下标（从 0 开始）；找不到输出 -1。",
    "inputDesc": "第一行 n；第二行 n 个升序整数；第三行待查找的数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, key, a[100], lo, hi, mid, ans = -1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &key);\n    lo = 0; hi = n - 1;\n    while (lo <= hi) {\n        mid = (lo + hi) / 2;\n        if (a[mid] == key) { ans = mid; break; }\n        else if (a[mid] < key) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    printf(\"%d\\n\", ans);\n    return 0;\n}"
  },
  {
    "id": "c15-04",
    "chapter": "第15章 排序与查找",
    "title": "第二大的数",
    "desc": "读入 n 个整数，输出其中第二大的不同值；若不存在（全部相同或只有一个数）输出 none。",
    "inputDesc": "第一行 n；第二行 n 个整数",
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
        "out": "3"
      },
      {
        "in": "3\n5 5 5\n",
        "out": "none"
      },
      {
        "in": "2\n1 2\n",
        "out": "1"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, x, max = 0, second = 0, has = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (!has) { max = x; has = 1; }\n        else if (x > max) { second = max; max = x; }\n        else if (x < max && (!second || x > second)) second = x;\n    }\n    if (!second) printf(\"none\\n\");\n    else printf(\"%d\\n\", second);\n    return 0;\n}"
  },
  {
    "id": "c15-05",
    "chapter": "第15章 排序与查找",
    "title": "统计数字出现次数",
    "desc": "读入 n 个 0~9 之间的整数，输出 0 到 9 各数字出现的次数，空格分隔。",
    "inputDesc": "第一行 n；第二行 n 个 0~9 的整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, x, c[10] = {0};\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) { scanf(\"%d\", &x); if (x >= 0 && x <= 9) c[x]++; }\n    for (i = 0; i < 10; i++) { if (i) printf(\" \"); printf(\"%d\", c[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c15-06",
    "chapter": "第15章 排序与查找",
    "title": "冒泡排序（降序）",
    "desc": "读入 n 个整数，用冒泡排序按从大到小排序后输出，数字之间一个空格。",
    "inputDesc": "第一行 n；第二行 n 个整数",
    "outputDesc": "降序序列",
    "samples": [
      {
        "in": "5\n1 5 3 2 4\n",
        "out": "5 4 3 2 1"
      }
    ],
    "tests": [
      {
        "in": "5\n1 5 3 2 4\n",
        "out": "5 4 3 2 1"
      },
      {
        "in": "2\n-1 -5\n",
        "out": "-1 -5"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, t, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j] < a[j + 1]) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) { if (i) printf(\" \"); printf(\"%d\", a[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c15-07",
    "chapter": "第15章 排序与查找",
    "title": "删除最大值",
    "desc": "读入 n 个整数，删除其中最大值（只删除一个，若并列删第一个），其余按原顺序输出。",
    "inputDesc": "第一行 n；第二行 n 个整数",
    "outputDesc": "剩下的 n-1 个数，空格分隔",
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
        "out": ""
      },
      {
        "in": "3\n-1 -5 -3\n",
        "out": "-5 -3"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, k = 0, a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 1; i < n; i++) if (a[i] > a[k]) k = i;\n    int first = 1;\n    for (i = 0; i < n; i++) {\n        if (i == k) continue;\n        if (!first) printf(\" \");\n        printf(\"%d\", a[i]);\n        first = 0;\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c16-01",
    "chapter": "第16章 进制与位运算",
    "title": "十进制转二进制",
    "desc": "读入一个非负整数，输出它的二进制形式（不含前导零；输入为 0 时输出 0）。",
    "inputDesc": "一个非负整数 n（n ≤ 10^9）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    long long n;\n    int bits[64], k = 0, i;\n    scanf(\"%lld\", &n);\n    if (n == 0) { printf(\"0\\n\"); return 0; }\n    while (n > 0) { bits[k++] = (int)(n % 2); n /= 2; }\n    for (i = k - 1; i >= 0; i--) printf(\"%d\", bits[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c16-02",
    "chapter": "第16章 进制与位运算",
    "title": "十进制转十六进制",
    "desc": "读入一个非负整数，输出它的大写十六进制形式（不含前导零）。",
    "inputDesc": "一个非负整数 n（n ≤ 2^31-1）",
    "outputDesc": "十六进制字符串（字母大写）",
    "samples": [
      {
        "in": "255\n",
        "out": "FF"
      }
    ],
    "tests": [
      {
        "in": "255\n",
        "out": "FF"
      },
      {
        "in": "0\n",
        "out": "0"
      },
      {
        "in": "3054\n",
        "out": "BEE"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int n;\n    char hex[16] = \"0123456789ABCDEF\";\n    int a[16], k = 0, i;\n    scanf(\"%u\", &n);\n    if (n == 0) { printf(\"0\\n\"); return 0; }\n    while (n > 0) { a[k++] = n % 16; n /= 16; }\n    for (i = k - 1; i >= 0; i--) putchar(hex[a[i]]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c16-03",
    "chapter": "第16章 进制与位运算",
    "title": "二进制转十进制",
    "desc": "读入一个只含 0 和 1 的字符串，输出它对应的十进制数。",
    "inputDesc": "一个二进制字符串（长度 ≤ 31）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[40];\n    unsigned long long v = 0;\n    int i;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++) v = v * 2 + (s[i] - '0');\n    printf(\"%llu\\n\", v);\n    return 0;\n}"
  },
  {
    "id": "c16-04",
    "chapter": "第16章 进制与位运算",
    "title": "二进制中 1 的个数",
    "desc": "读入一个非负整数，输出它二进制表示中 1 的个数。",
    "inputDesc": "一个非负整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int n;\n    int c = 0;\n    scanf(\"%u\", &n);\n    while (n) { n &= n - 1; c++; }\n    printf(\"%d\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c16-05",
    "chapter": "第16章 进制与位运算",
    "title": "判断 2 的幂",
    "desc": "判断一个正整数是不是 2 的整数次幂。是输出 yes，否则 no。",
    "inputDesc": "一个正整数 n",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int n;\n    scanf(\"%u\", &n);\n    printf((n > 0 && (n & (n - 1)) == 0) ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c16-06",
    "chapter": "第16章 进制与位运算",
    "title": "十进制转八进制",
    "desc": "读入一个非负整数，输出它的八进制形式（不含前导零）。",
    "inputDesc": "一个非负整数 n",
    "outputDesc": "八进制字符串",
    "samples": [
      {
        "in": "8\n",
        "out": "10"
      }
    ],
    "tests": [
      {
        "in": "8\n",
        "out": "10"
      },
      {
        "in": "0\n",
        "out": "0"
      },
      {
        "in": "64\n",
        "out": "100"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int n;\n    int a[20], k = 0, i;\n    scanf(\"%u\", &n);\n    if (n == 0) { printf(\"0\\n\"); return 0; }\n    while (n > 0) { a[k++] = n % 8; n /= 8; }\n    for (i = k - 1; i >= 0; i--) printf(\"%d\", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c17-01",
    "chapter": "第17章 递归与数学",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long s = 1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) s *= 2;\n    printf(\"%lld\\n\", s - 1);\n    return 0;\n}"
  },
  {
    "id": "c17-02",
    "chapter": "第17章 递归与数学",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long f = 1, s = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) { f *= i; s += f; }\n    printf(\"%lld\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c17-03",
    "chapter": "第17章 递归与数学",
    "title": "递归逆序输出整数",
    "desc": "用递归函数把读入的正整数倒序输出（例如 123 输出 321）。",
    "inputDesc": "一个正整数",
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
        "in": "5\n",
        "out": "5"
      },
      {
        "in": "1000\n",
        "out": "0001"
      }
    ],
    "answer": "#include <stdio.h>\n\nvoid rev(long long n)\n{\n    if (n < 10) { printf(\"%lld\\n\", n); return; }\n    printf(\"%lld\", n % 10);\n    rev(n / 10);\n}\n\nint main(void)\n{\n    long long n;\n    scanf(\"%lld\", &n);\n    rev(n);\n    return 0;\n}"
  },
  {
    "id": "c17-04",
    "chapter": "第17章 递归与数学",
    "title": "递归求幂",
    "desc": "用递归函数求 x 的 n 次方（n 为非负整数）。",
    "inputDesc": "一行两个整数 x 和 n（|x| ≤ 10，0 ≤ n ≤ 10）",
    "outputDesc": "x 的 n 次方",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nlong long power(int x, int n)\n{\n    if (n == 0) return 1;\n    return x * power(x, n - 1);\n}\n\nint main(void)\n{\n    int x, n;\n    scanf(\"%d %d\", &x, &n);\n    printf(\"%lld\\n\", power(x, n));\n    return 0;\n}"
  },
  {
    "id": "c17-05",
    "chapter": "第17章 递归与数学",
    "title": "求平方根（保留两位）",
    "desc": "读入一个非负数，用迭代法求它的平方根，保留两位小数输出。",
    "inputDesc": "一个非负实数 x",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    double x, g;\n    int i;\n    scanf(\"%lf\", &x);\n    if (x <= 0) { printf(\"0.00\\n\"); return 0; }\n    g = x;\n    for (i = 0; i < 60; i++) g = (g + x / g) / 2.0;\n    printf(\"%.2f\\n\", g);\n    return 0;\n}"
  },
  {
    "id": "c17-06",
    "chapter": "第17章 递归与数学",
    "title": "完全平方数",
    "desc": "判断一个非负整数是不是完全平方数。是输出 yes，否则 no。",
    "inputDesc": "一个非负整数 n",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    scanf(\"%d\", &n);\n    for (i = 0; i * i <= n; i++)\n        if (i * i == n) { printf(\"yes\\n\"); return 0; }\n    printf(\"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c17-07",
    "chapter": "第17章 递归与数学",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint isp(int n)\n{\n    int i;\n    if (n < 2) return 0;\n    for (i = 2; i * i <= n; i++) if (n % i == 0) return 0;\n    return 1;\n}\n\nint main(void)\n{\n    int n, i, c = 0;\n    scanf(\"%d\", &n);\n    for (i = 3; i + 2 <= n; i += 2)\n        if (isp(i) && isp(i + 2)) c++;\n    printf(\"%d\\n\", c);\n    return 0;\n}"
  },
  {
    "id": "c18-01",
    "chapter": "第18章 文件进阶",
    "title": "统计文件行数",
    "desc": "统计 a.txt 的行数（以换行符分隔；最后一行没有换行也算一行）。",
    "inputDesc": "无标准输入；数据在 a.txt",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, lines = 0, last = '\\n';\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) { if (c == '\\n') lines++; last = (char)c; }\n    fclose(fp);\n    if (last != '\\n') lines++;\n    printf(\"%d\\n\", lines);\n    return 0;\n}"
  },
  {
    "id": "c18-02",
    "chapter": "第18章 文件进阶",
    "title": "统计文件单词数",
    "desc": "统计 a.txt 中由连续非空白字符组成的单词个数。",
    "inputDesc": "无标准输入；数据在 a.txt",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, count = 0, inword = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) {\n        if (c == ' ' || c == '\\n' || c == '\\t' || c == '\\r') inword = 0;\n        else if (!inword) { inword = 1; count++; }\n    }\n    fclose(fp);\n    printf(\"%d\\n\", count);\n    return 0;\n}"
  },
  {
    "id": "c18-03",
    "chapter": "第18章 文件进阶",
    "title": "文件中的第二大值",
    "desc": "a.txt 中有若干整数，输出其中第二大的不同值；不存在则输出 none。",
    "inputDesc": "无标准输入；数据在 a.txt",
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
        "out": "3",
        "files": {
          "a.txt": "3 9 2 9 1\n"
        }
      },
      {
        "in": "",
        "out": "none",
        "files": {
          "a.txt": "5 5 5\n"
        }
      },
      {
        "in": "",
        "out": "-2",
        "files": {
          "a.txt": "10 -2\n"
        }
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int x, max = 0, second = 0, has = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while (fscanf(fp, \"%d\", &x) == 1) {\n        if (!has) { max = x; has = 1; }\n        else if (x > max) { second = max; max = x; }\n        else if (x < max && (!second || x > second)) second = x;\n    }\n    fclose(fp);\n    if (!second) printf(\"none\\n\");\n    else printf(\"%d\\n\", second);\n    return 0;\n}"
  },
  {
    "id": "c18-04",
    "chapter": "第18章 文件进阶",
    "title": "把文件内容逆序写入",
    "desc": "读入 a.txt 的全部字符，逆序后写入 b.txt。",
    "inputDesc": "无标准输入；源文件 a.txt",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *in, *out;\n    char buf[4096];\n    int n = 0, i, c;\n    in = fopen(\"a.txt\", \"r\");\n    if (in == NULL) return 1;\n    while ((c = fgetc(in)) != EOF && n < 4096) buf[n++] = (char)c;\n    fclose(in);\n    out = fopen(\"b.txt\", \"w\");\n    if (out == NULL) return 1;\n    for (i = n - 1; i >= 0; i--) fputc(buf[i], out);\n    fclose(out);\n    return 0;\n}"
  },
  {
    "id": "c18-05",
    "chapter": "第18章 文件进阶",
    "title": "合并两个文件",
    "desc": "把 a.txt 的内容后接 b.txt 的内容，一起写入 c.txt。",
    "inputDesc": "无标准输入；源文件 a.txt 与 b.txt",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *out, *fp;\n    const char *names[2] = {\"a.txt\", \"b.txt\"};\n    int i, c;\n    out = fopen(\"c.txt\", \"w\");\n    if (out == NULL) return 1;\n    for (i = 0; i < 2; i++) {\n        fp = fopen(names[i], \"r\");\n        if (fp == NULL) { fclose(out); return 1; }\n        while ((c = fgetc(fp)) != EOF) fputc(c, out);\n        fclose(fp);\n    }\n    fclose(out);\n    return 0;\n}"
  },
  {
    "id": "c18-06",
    "chapter": "第18章 文件进阶",
    "title": "最长行的长度",
    "desc": "输出 a.txt 中最长一行的字符数（不含换行符）。",
    "inputDesc": "无标准输入；数据在 a.txt",
    "outputDesc": "最长行的字符数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp;\n    int c, cur = 0, best = 0;\n    fp = fopen(\"a.txt\", \"r\");\n    if (fp == NULL) return 1;\n    while ((c = fgetc(fp)) != EOF) {\n        if (c == '\\n') { if (cur > best) best = cur; cur = 0; }\n        else cur++;\n    }\n    if (cur > best) best = cur;\n    fclose(fp);\n    printf(\"%d\\n\", best);\n    return 0;\n}"
  },
  {
    "id": "c19-01",
    "chapter": "第19章 二维数组进阶",
    "title": "对角线元素之和",
    "desc": "读入 n×n 矩阵，求主对角线与副对角线上所有元素之和（中心元素只算一次）。",
    "inputDesc": "第一行 n；接下来 n 行，每行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a, s = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &a);\n            if (i == j || i + j == n - 1) s += a;\n        }\n    printf(\"%d\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c19-02",
    "chapter": "第19章 二维数组进阶",
    "title": "矩阵乘法",
    "desc": "读入两个 n×n 矩阵 A、B，输出 A×B。每行数字之间一个空格。",
    "inputDesc": "第一行 n（n ≤ 5）；接着 n 行 A；再接着 n 行 B",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, k, a[5][5], b[5][5], c[5][5];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf(\"%d\", &b[i][j]);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            c[i][j] = 0;\n            for (k = 0; k < n; k++) c[i][j] += a[i][k] * b[k][j];\n        }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) { if (j) printf(\" \"); printf(\"%d\", c[i][j]); }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": "c19-03",
    "chapter": "第19章 二维数组进阶",
    "title": "数字方阵",
    "desc": "输出 n×n 的方阵：从 1 开始按行依次递增，每行数字之间一个空格。",
    "inputDesc": "一个正整数 n（n ≤ 10）",
    "outputDesc": "n 行数字",
    "samples": [
      {
        "in": "3\n",
        "out": "1 2 3\n4 5 6\n7 8 9"
      }
    ],
    "tests": [
      {
        "in": "3\n",
        "out": "1 2 3\n4 5 6\n7 8 9"
      },
      {
        "in": "1\n",
        "out": "1"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, v = 1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) { if (j) printf(\" \"); printf(\"%d\", v++); }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": "c19-04",
    "chapter": "第19章 二维数组进阶",
    "title": "每行最大值",
    "desc": "读入 n 行 m 列矩阵，输出每一行的最大值，每行一个。",
    "inputDesc": "第一行 n m；接下来 n 行，每行 m 个整数",
    "outputDesc": "共 n 行",
    "samples": [
      {
        "in": "2 3\n1 9 2\n-5 -1 -3\n",
        "out": "9\n-1"
      }
    ],
    "tests": [
      {
        "in": "2 3\n1 9 2\n-5 -1 -3\n",
        "out": "9\n-1"
      },
      {
        "in": "1 1\n7\n",
        "out": "7"
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, m, i, j, x, best;\n    scanf(\"%d %d\", &n, &m);\n    for (i = 0; i < n; i++) {\n        best = 0;\n        for (j = 0; j < m; j++) {\n            scanf(\"%d\", &x);\n            if (j == 0 || x > best) best = x;\n        }\n        printf(\"%d\\n\", best);\n    }\n    return 0;\n}"
  },
  {
    "id": "c19-05",
    "chapter": "第19章 二维数组进阶",
    "title": "矩阵周边元素之和",
    "desc": "读入 n×n 矩阵，求最外圈（第一行、最后一行、第一列、最后一列）元素之和。",
    "inputDesc": "第一行 n；接下来 n 行，每行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a[10][10], s = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++)\n            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) s += a[i][j];\n    printf(\"%d\\n\", s);\n    return 0;\n}"
  },
  {
    "id": "c19-06",
    "chapter": "第19章 二维数组进阶",
    "title": "单位矩阵判断",
    "desc": "判断一个 n×n 矩阵是不是单位矩阵（主对角线全为 1，其余全为 0）。是输出 yes，否则 no。",
    "inputDesc": "第一行 n；接下来 n 行，每行 n 个整数",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, a, ok = 1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &a);\n            if (i == j && a != 1) ok = 0;\n            if (i != j && a != 0) ok = 0;\n        }\n    printf(ok ? \"yes\\n\" : \"no\\n\");\n    return 0;\n}"
  },
  {
    "id": "c20-01",
    "chapter": "第20章 结构体综合",
    "title": "按成绩排序输出姓名",
    "desc": "读入 n 名学生，按成绩从高到低输出姓名，每行一个（成绩相同保持输入顺序）。",
    "inputDesc": "第一行 n；接下来 n 行，每行「姓名 成绩」",
    "outputDesc": "排序后的姓名",
    "samples": [
      {
        "in": "3\ntom 85\namy 92\nbob 78\n",
        "out": "amy\ntom\nbob"
      }
    ],
    "tests": [
      {
        "in": "3\ntom 85\namy 92\nbob 78\n",
        "out": "amy\ntom\nbob"
      },
      {
        "in": "2\na 60\nb 60\n",
        "out": "a\nb"
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct stu { char name[21]; int score; };\n\nint main(void)\n{\n    int n, i, j;\n    struct stu a[100], t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %d\", a[i].name, &a[i].score);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (a[j].score < a[j + 1].score) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) printf(\"%s\\n\", a[i].name);\n    return 0;\n}"
  },
  {
    "id": "c20-02",
    "chapter": "第20章 结构体综合",
    "title": "日期是这一年的第几天",
    "desc": "读入年月日，输出它是这一年的第几天（需要考虑闰年）。",
    "inputDesc": "一行三个整数：年 月 日",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int y, m, d, i, days = 0;\n    int tab[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};\n    scanf(\"%d %d %d\", &y, &m, &d);\n    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) tab[1] = 29;\n    for (i = 0; i < m - 1; i++) days += tab[i];\n    days += d;\n    printf(\"%d\\n\", days);\n    return 0;\n}"
  },
  {
    "id": "c20-03",
    "chapter": "第20章 结构体综合",
    "title": "成绩分段统计",
    "desc": "读入 n 个成绩，按「不及格(<60)、60-69、70-79、80-89、90-100」五段统计人数，空格分隔输出。",
    "inputDesc": "第一行 n；第二行 n 个整数成绩",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, s, c[5] = {0, 0, 0, 0, 0};\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &s);\n        if (s < 60) c[0]++;\n        else if (s < 70) c[1]++;\n        else if (s < 80) c[2]++;\n        else if (s < 90) c[3]++;\n        else c[4]++;\n    }\n    for (i = 0; i < 5; i++) { if (i) printf(\" \"); printf(\"%d\", c[i]); }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": "c20-04",
    "chapter": "第20章 结构体综合",
    "title": "年龄最大的人",
    "desc": "读入 n 条「姓名 年龄」记录，输出年龄最大者的姓名（并列取最先出现的）。",
    "inputDesc": "第一行 n；接下来 n 行，每行「姓名 年龄」",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nstruct person { char name[21]; int age; };\n\nint main(void)\n{\n    int n, i, best = 0;\n    struct person a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %d\", a[i].name, &a[i].age);\n    for (i = 1; i < n; i++) if (a[i].age > a[best].age) best = i;\n    printf(\"%s\\n\", a[best].name);\n    return 0;\n}"
  },
  {
    "id": "c20-05",
    "chapter": "第20章 结构体综合",
    "title": "按学号排序",
    "desc": "读入 n 条「学号 姓名」，按学号从小到大输出「学号 姓名」。",
    "inputDesc": "第一行 n；接下来 n 行，每行「学号 姓名」",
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
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nstruct stu { char id[21]; char name[21]; };\n\nint main(void)\n{\n    int n, i, j;\n    struct stu a[100], t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%s %s\", a[i].id, a[i].name);\n    for (i = 0; i < n - 1; i++)\n        for (j = 0; j < n - 1 - i; j++)\n            if (strcmp(a[j].id, a[j + 1].id) > 0) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    for (i = 0; i < n; i++) printf(\"%s %s\\n\", a[i].id, a[i].name);\n    return 0;\n}"
  },
  {
    "id": "c9-05",
    "chapter": "第9章 二维数组",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int a[3][4], i, j, k;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 4; j++)\n            scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < 3; i++) {\n        k = 0;\n        for (j = 1; j < 4; j++)\n            if (a[i][j] < a[i][k]) k = j;\n        printf(\"min=%d,col=%d\\n\", a[i][k], k + 1);\n    }\n    return 0;\n}"
  },
  {
    "id": "c9-06",
    "chapter": "第9章 二维数组",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int n, i, j, k, a[9][9];\n    scanf(\"%d\", &n);\n    k = 2;\n    for (i = 0; i < n; i++)\n        for (j = 0; j < n; j++) {\n            if (i >= j) a[i][j] = 1;\n            else a[i][j] = k++;\n        }\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++)\n            printf(\"%4d\", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": "c9-07",
    "chapter": "第9章 二维数组",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    int a[3][4], i, j, cnt = 0;\n    double sum = 0.0, avg;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 4; j++) {\n            scanf(\"%d\", &a[i][j]);\n            sum += a[i][j];\n        }\n    avg = sum / 12.0;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 4; j++)\n            if (a[i][j] > avg) cnt++;\n    printf(\"%d\\n\", cnt);\n    return 0;\n}"
  },
  {
    "id": "c14-08",
    "chapter": "第14章 字符串进阶",
    "title": "数字字符串转整数",
    "desc": "读入一个只由数字字符组成的字符串（长度小于 9，可能含前导 0），把它转换成一个十进制整数输出（不输出前导 0）。",
    "inputDesc": "一个数字字符串（长度 1~8）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[16];\n    int i;\n    long n = 0;\n    scanf(\"%s\", s);\n    for (i = 0; s[i] != '\\0'; i++)\n        n = n * 10 + (s[i] - '0');\n    printf(\"%ld\\n\", n);\n    return 0;\n}"
  },
  {
    "id": "c14-09",
    "chapter": "第14章 字符串进阶",
    "title": "统计四类字符个数",
    "desc": "读入一行字符串（长度小于 128，可含空格），分别统计大写字母、小写字母、数字字符和其他字符的个数（空格算「其他」），按格式输出。",
    "inputDesc": "一行字符串（可含空格）",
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
      }
    ],
    "answer": "#include <stdio.h>\n\nint main(void)\n{\n    char s[128];\n    int i, up = 0, lo = 0, di = 0, ot = 0;\n    fgets(s, sizeof s, stdin);\n    for (i = 0; s[i] != '\\0' && s[i] != '\\n'; i++) {\n        if (s[i] >= 'A' && s[i] <= 'Z') up++;\n        else if (s[i] >= 'a' && s[i] <= 'z') lo++;\n        else if (s[i] >= '0' && s[i] <= '9') di++;\n        else ot++;\n    }\n    printf(\"upper=%d,lower=%d,digit=%d,other=%d\\n\", up, lo, di, ot);\n    return 0;\n}"
  },
  {
    "id": "c14-10",
    "chapter": "第14章 字符串进阶",
    "title": "正序接逆序",
    "desc": "读入一个不含空格的字符串 s（长度小于 64），构造字符串 t：先放 s 的正序，再放 s 的逆序，输出 t。",
    "inputDesc": "一个不含空格的字符串（长度 1~63）",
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
      }
    ],
    "answer": "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char s[64], t[128];\n    int i, len;\n    scanf(\"%s\", s);\n    len = strlen(s);\n    for (i = 0; i < len; i++) t[i] = s[i];\n    for (i = 0; i < len; i++) t[len + i] = s[len - 1 - i];\n    t[2 * len] = '\\0';\n    printf(\"%s\\n\", t);\n    return 0;\n}"
  }
];

// 对外只给题面（不含答案与隐藏用例）
function publicList() {
  return problems.map((p) => ({
    id: p.id, chapter: p.chapter, title: p.title, desc: p.desc,
    inputDesc: p.inputDesc, outputDesc: p.outputDesc, samples: p.samples,
  }));
}

function getProblem(id) {
  return problems.find((p) => p.id === id) || null;
}

module.exports = { problems, publicList, getProblem };
