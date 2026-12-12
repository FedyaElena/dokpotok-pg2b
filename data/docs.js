window.DOCS = [
 {
  "key": "doc2",
  "fileNames": [
   "2.pdf"
  ],
  "invoiceFile": "2.pdf",
  "invoice": {
   "supplier": "Быстрая доставка",
   "inn": "",
   "number": "210583",
   "date": "14.08.2021",
   "net": 694.18,
   "vatRate": 0,
   "vat": 0.0,
   "total": 694.18,
   "currency": "EUR"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.08.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Быстрая доставка",
    "currency": "EUR",
    "amount": 964.18,
    "transport": "П9242160",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "210583",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 694.18,
    "div": null,
    "find": {
     "transport": [
      "П9242160"
     ],
     "amount": [
      "694",
      "694"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 694.18,
    "wrong": 964.18,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc8",
  "fileNames": [
   "8.pdf"
  ],
  "invoiceFile": "8.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "45251",
   "date": "30.09.2020",
   "net": 1511.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1511.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 2,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "30.09.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 661.84,
    "transport": "Q0234794",
    "payer": "Gulf Shipping",
    "docNo": "45251",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 1511.0,
    "div": 36,
    "find": {
     "transport": [
      "D2170457"
     ],
     "amount": [
      "1 511",
      "1511"
     ]
    }
   },
   {
    "date": "30.09.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 849.16,
    "transport": "Q0234794",
    "payer": "Gulf Shipping",
    "docNo": "45251",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 1511.0,
    "div": 47,
    "find": {
     "transport": [
      "Q0234794"
     ],
     "amount": [
      "1 511",
      "1511"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "transport",
    "correct": "D2170457",
    "wrong": "Q0234794",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc9",
  "fileNames": [
   "9.pdf"
  ],
  "invoiceFile": "9.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "45391",
   "date": "12.10.2020",
   "net": 1723.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1723.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 2,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "12.10.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "EUR",
    "amount": 486.5,
    "transport": "Z6782593",
    "payer": "Gulf Shipping",
    "docNo": "45391",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "src": 973.0,
    "div": 47,
    "find": {
     "transport": [
      "Z6782593"
     ],
     "amount": [
      "973",
      "973"
     ]
    }
   },
   {
    "date": "12.10.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 486.5,
    "transport": "Q3281762",
    "payer": "Gulf Shipping",
    "docNo": "45391",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "src": 973.0,
    "div": 47,
    "find": {
     "transport": [
      "Q3281762"
     ],
     "amount": [
      "973",
      "973"
     ]
    }
   },
   {
    "date": "12.10.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 375.0,
    "transport": "Z6782593",
    "payer": "Gulf Shipping",
    "docNo": "45391",
    "desc": "Простои",
    "base": "по объему",
    "src": 750.0,
    "div": 47,
    "find": {
     "transport": [
      "Z6782593"
     ],
     "amount": [
      "750",
      "750"
     ]
    }
   },
   {
    "date": "12.10.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 375.0,
    "transport": "Q3281762",
    "payer": "Gulf Shipping",
    "docNo": "45391",
    "desc": "Простои",
    "base": "по объему",
    "src": 750.0,
    "div": 47,
    "find": {
     "transport": [
      "Q3281762"
     ],
     "amount": [
      "750",
      "750"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc11",
  "fileNames": [
   "11.pdf"
  ],
  "invoiceFile": "11.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "46297",
   "date": "11.01.2021",
   "net": 180.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 180.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "11.01.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 810.0,
    "transport": "D1120604",
    "payer": "Gulf Shipping",
    "docNo": "46297",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 180.0,
    "div": null,
    "find": {
     "transport": [
      "D1120604"
     ],
     "amount": [
      "180",
      "180"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 180.0,
    "wrong": 810.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc16",
  "fileNames": [
   "16.pdf"
  ],
  "invoiceFile": "16.pdf",
  "invoice": {
   "supplier": "КонтТраст",
   "inn": "",
   "number": "43368.2",
   "date": "29.04.2026",
   "net": 93900.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 93900.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "29.04.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "USD",
    "amount": 48000.0,
    "transport": "U0056013",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "43368.2",
    "desc": "Вывоз",
    "base": "",
    "src": 48000.0,
    "div": null,
    "find": {
     "transport": [
      "U0056013"
     ],
     "amount": [
      "48 000",
      "48000"
     ]
    }
   },
   {
    "date": "29.04.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "RUB",
    "amount": 45900.0,
    "transport": "U0056013",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "43368.2",
    "desc": "Терминальная обработка",
    "base": "",
    "src": 45900.0,
    "div": null,
    "find": {
     "transport": [
      "U0056013"
     ],
     "amount": [
      "45 900",
      "45900"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc19",
  "fileNames": [
   "19.pdf"
  ],
  "invoiceFile": "19.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "YN6583-683",
   "date": "20.02.2020",
   "net": 9300.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 9300.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 3,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "20.02.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 2700.0,
    "transport": "Т4590952",
    "payer": "Best Goods Trader",
    "docNo": "YN6583-683",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 8100.0,
    "div": 3,
    "find": {
     "transport": [
      "Т4590952"
     ],
     "amount": [
      "8 100",
      "8100"
     ]
    }
   },
   {
    "date": "20.02.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 2700.0,
    "transport": "Ъ2282801",
    "payer": "Best Goods Trader",
    "docNo": "YN6583-683",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 8100.0,
    "div": 3,
    "find": {
     "transport": [
      "Ъ2282801"
     ],
     "amount": [
      "8 100",
      "8100"
     ]
    }
   },
   {
    "date": "20.02.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 2700.0,
    "transport": "Х8151686",
    "payer": "Best Goods Trader",
    "docNo": "YN6583-683",
    "desc": "Фрахт",
    "base": "по стоимости",
    "src": 8100.0,
    "div": 3,
    "find": {
     "transport": [
      "Х8151686"
     ],
     "amount": [
      "8 100",
      "8100"
     ]
    }
   },
   {
    "date": "20.02.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 400.0,
    "transport": "Т4590952",
    "payer": "Best Goods Trader",
    "docNo": "YN6583-683",
    "desc": "Дополнительные услуги",
    "base": "по количеству",
    "src": 1200.0,
    "div": 3,
    "find": {
     "transport": [
      "Т4590952"
     ],
     "amount": [
      "1 200",
      "1200"
     ]
    }
   },
   {
    "date": "20.02.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 400.0,
    "transport": "Ъ2282801",
    "payer": "Best Goods Trader",
    "docNo": "YN6583-683",
    "desc": "Дополнительные услуги",
    "base": "по количеству",
    "src": 1200.0,
    "div": 3,
    "find": {
     "transport": [
      "Ъ2282801"
     ],
     "amount": [
      "1 200",
      "1200"
     ]
    }
   },
   {
    "date": "20.02.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 400.0,
    "transport": "Х8151686",
    "payer": "Best Goods Trader",
    "docNo": "YN6583-683",
    "desc": "Дополнительные услуги",
    "base": "по количеству",
    "src": 1200.0,
    "div": 3,
    "find": {
     "transport": [
      "Х8151686"
     ],
     "amount": [
      "1 200",
      "1200"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 2,
    "col": "base",
    "correct": "по количеству",
    "wrong": "по стоимости",
    "type": "неверная база распределения"
   }
  ]
 },
 {
  "key": "doc25",
  "fileNames": [
   "25.pdf"
  ],
  "invoiceFile": "25.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "AH8988-591",
   "date": "22.09.2021",
   "net": 9700.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 9700.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "22.09.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 7900.0,
    "transport": "Ц1306905",
    "payer": "Best Goods Trader",
    "docNo": "AH8988-591",
    "desc": "Фрахт",
    "base": "",
    "src": 9700.0,
    "div": null,
    "find": {
     "transport": [
      "Ц1306905"
     ],
     "amount": [
      "9 700",
      "9700"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 9700.0,
    "wrong": 7900.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc27",
  "fileNames": [
   "27.pdf"
  ],
  "invoiceFile": "27.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "WO9899-830",
   "date": "16.11.2021",
   "net": 12432.75,
   "vatRate": 0,
   "vat": 0.0,
   "total": 12432.75,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "16.11.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 10800.0,
    "transport": "Й0461541",
    "payer": "Best Goods Trader",
    "docNo": "WO9899-830",
    "desc": "Фрахт",
    "base": "",
    "src": 10800.0,
    "div": null,
    "find": {
     "transport": [
      "Й0461541"
     ],
     "amount": [
      "10 800",
      "10800"
     ]
    }
   },
   {
    "date": "16.11.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 220.0,
    "transport": "Й0461541",
    "payer": "Best Goods Trader",
    "docNo": "WO9899-830",
    "desc": "Терминальная обработка",
    "base": "",
    "src": 220.0,
    "div": null,
    "find": {
     "transport": [
      "Й0461541"
     ],
     "amount": [
      "220",
      "220"
     ]
    }
   },
   {
    "date": "16.11.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "EUR",
    "amount": 1412.75,
    "transport": "Й0461541",
    "payer": "Best Goods Trader",
    "docNo": "WO9899-830",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 1412.75,
    "div": null,
    "find": {
     "transport": [
      "Й0461541"
     ],
     "amount": [
      "1 413",
      "1413"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 2,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc43",
  "fileNames": [
   "43.pdf"
  ],
  "invoiceFile": "43.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "538",
   "date": "24.11.2025",
   "net": 297583.33,
   "vatRate": 20,
   "vat": 59516.67,
   "total": 357100.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 4,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 40000.0,
    "transport": "Ф1796085",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Экспедиторские услуги",
    "base": "по количеству",
    "src": 192000.0,
    "div": 4,
    "find": {
     "transport": [
      "Ф1796085"
     ],
     "amount": [
      "192 000",
      "192000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 40000.0,
    "transport": "Щ7180204",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Экспедиторские услуги",
    "base": "по количеству",
    "src": 192000.0,
    "div": 4,
    "find": {
     "transport": [
      "Щ7180204"
     ],
     "amount": [
      "192 000",
      "192000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 40000.0,
    "transport": "Щ0727406",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Экспедиторские услуги",
    "base": "по количеству",
    "src": 192000.0,
    "div": 4,
    "find": {
     "transport": [
      "Щ0727406"
     ],
     "amount": [
      "192 000",
      "192000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 40000.0,
    "transport": "П3098261",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Экспедиторские услуги",
    "base": "по количеству",
    "src": 192000.0,
    "div": 4,
    "find": {
     "transport": [
      "П3098261"
     ],
     "amount": [
      "192 000",
      "192000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 4750.0,
    "transport": "Щ7180204",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Простои",
    "base": "по количеству",
    "src": 17100.0,
    "div": 3,
    "find": {
     "transport": [
      "Щ7180204"
     ],
     "amount": [
      "17 100",
      "17100"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 4750.0,
    "transport": "Щ0727406",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Простои",
    "base": "по количеству",
    "src": 17100.0,
    "div": 3,
    "find": {
     "transport": [
      "Щ0727406"
     ],
     "amount": [
      "17 100",
      "17100"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 4750.0,
    "transport": "П3098261",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Простои",
    "base": "по количеству",
    "src": 17100.0,
    "div": 3,
    "find": {
     "transport": [
      "П3098261"
     ],
     "amount": [
      "17 100",
      "17100"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "Щ0727406",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Вывоз",
    "base": "по количеству",
    "src": 148000.0,
    "div": 4,
    "find": {
     "transport": [
      "Ф1796085"
     ],
     "amount": [
      "148 000",
      "148000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "Щ7180204",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Вывоз",
    "base": "по количеству",
    "src": 148000.0,
    "div": 4,
    "find": {
     "transport": [
      "Щ7180204"
     ],
     "amount": [
      "148 000",
      "148000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "Щ0727406",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Вывоз",
    "base": "по количеству",
    "src": 148000.0,
    "div": 4,
    "find": {
     "transport": [
      "Щ0727406"
     ],
     "amount": [
      "148 000",
      "148000"
     ]
    }
   },
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.34,
    "transport": "П3098261",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "538",
    "desc": "Вывоз",
    "base": "по количеству",
    "src": 148000.0,
    "div": 4,
    "find": {
     "transport": [
      "П3098261"
     ],
     "amount": [
      "148 000",
      "148000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 7,
    "col": "transport",
    "correct": "Ф1796085",
    "wrong": "Щ0727406",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc44",
  "fileNames": [
   "44.pdf"
  ],
  "invoiceFile": "44.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "426",
   "date": "03.09.2025",
   "net": 1983000.0,
   "vatRate": 20,
   "vat": 396600.0,
   "total": 2379600.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 20,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "А1234567",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "А1234567"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Б7654321",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Б7654321"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "В1122334",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "В1122334"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Г9988776",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Г9988776"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Д2468013",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Д2468013"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Е1357924",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Е1357924"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Ж5555555",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Ж5555555"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "З1234567",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "З1234567"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "И0000001",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "И0000001"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Й9876543",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "поровну",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Й9876543"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "К1111111",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "К1111111"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Л2222222",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Л2222222"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "М3333333",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "М3333333"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Н4444444",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Н4444444"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "О5555555",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "О5555555"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "П6666666",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "П6666666"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 105000.0,
    "transport": "Р7777777",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "по количеству",
    "src": 2142000.0,
    "div": 17,
    "find": {
     "transport": [
      "Р7777777"
     ],
     "amount": [
      "2 142 000",
      "2142000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 96000.0,
    "transport": "С8888888",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "",
    "src": 115200.0,
    "div": null,
    "find": {
     "transport": [
      "С8888888"
     ],
     "amount": [
      "115 200",
      "115200"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 60000.0,
    "transport": "Т9999999",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "",
    "src": 72000.0,
    "div": null,
    "find": {
     "transport": [
      "Т9999999"
     ],
     "amount": [
      "72 000",
      "72000"
     ]
    }
   },
   {
    "date": "03.09.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 42000.0,
    "transport": "У1212121",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "426",
    "desc": "Простои",
    "base": "",
    "src": 50400.0,
    "div": null,
    "find": {
     "transport": [
      "У1212121"
     ],
     "amount": [
      "50 400",
      "50400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 9,
    "col": "base",
    "correct": "по количеству",
    "wrong": "поровну",
    "type": "неверная база распределения"
   }
  ]
 },
 {
  "key": "doc65",
  "fileNames": [
   "65.pdf"
  ],
  "invoiceFile": "65.pdf",
  "invoice": {
   "supplier": "NAS Cargo",
   "inn": "",
   "number": "967390397/UT",
   "date": "18.06.2025",
   "net": 34795.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 34795.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 7,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4465.0,
    "transport": "Р5281739",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 26790.0,
    "div": 6,
    "find": {
     "transport": [
      "Р5281739"
     ],
     "amount": [
      "26 790",
      "26790"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4465.0,
    "transport": "Х7148305",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 26790.0,
    "div": 6,
    "find": {
     "transport": [
      "С3064928"
     ],
     "amount": [
      "26 790",
      "26790"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4465.0,
    "transport": "Т8510476",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 26790.0,
    "div": 6,
    "find": {
     "transport": [
      "Т8510476"
     ],
     "amount": [
      "26 790",
      "26790"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4465.0,
    "transport": "У1938752",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 26790.0,
    "div": 6,
    "find": {
     "transport": [
      "У1938752"
     ],
     "amount": [
      "26 790",
      "26790"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4465.0,
    "transport": "Ф4629013",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 26790.0,
    "div": 6,
    "find": {
     "transport": [
      "Ф4629013"
     ],
     "amount": [
      "26 790",
      "26790"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4465.0,
    "transport": "Х7148305",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по количеству",
    "src": 26790.0,
    "div": 6,
    "find": {
     "transport": [
      "Х7148305"
     ],
     "amount": [
      "26 790",
      "26790"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 4365.0,
    "transport": "Ц9701264",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 4365.0,
    "div": 26,
    "find": {
     "transport": [
      "Ц9701264"
     ],
     "amount": [
      "4 365",
      "4365"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 554.92,
    "transport": "Р5281739",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 52,
    "find": {
     "transport": [
      "Р5281739"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 672.18,
    "transport": "С3064928",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 63,
    "find": {
     "transport": [
      "С3064928"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 555.13,
    "transport": "Т8510476",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 52,
    "find": {
     "transport": [
      "Т8510476"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 554.92,
    "transport": "У1938752",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 52,
    "find": {
     "transport": [
      "У1938752"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 554.92,
    "transport": "Ф4629013",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 52,
    "find": {
     "transport": [
      "Ф4629013"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 470.53,
    "transport": "Х7148305",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 44,
    "find": {
     "transport": [
      "Х7148305"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   },
   {
    "date": "18.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 277.4,
    "transport": "Ц9701264",
    "payer": "",
    "docNo": "967390397/UT",
    "desc": "Простои",
    "base": "по объему",
    "src": 3640.0,
    "div": 26,
    "find": {
     "transport": [
      "Ц9701264"
     ],
     "amount": [
      "3 640",
      "3640"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 1,
    "col": "transport",
    "correct": "С3064928",
    "wrong": "Х7148305",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc67",
  "fileNames": [
   "67.pdf"
  ],
  "invoiceFile": "67.pdf",
  "invoice": {
   "supplier": "NAS Cargo",
   "inn": "",
   "number": "234571766/CQ",
   "date": "22.04.2025",
   "net": 32500.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 32500.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 4,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 75.0,
    "transport": "Г5602963",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 75.0,
    "div": null,
    "find": {
     "transport": [
      "Г5602963"
     ],
     "amount": [
      "75",
      "75"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8050.0,
    "transport": "Г5602963",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Фрахт",
    "base": "",
    "src": 8050.0,
    "div": null,
    "find": {
     "transport": [
      "Г5602963"
     ],
     "amount": [
      "8 050",
      "8050"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 75.0,
    "transport": "Г2458391",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 75.0,
    "div": null,
    "find": {
     "transport": [
      "Г2458391"
     ],
     "amount": [
      "75",
      "75"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8050.0,
    "transport": "Г2458391",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Фрахт",
    "base": "",
    "src": 8050.0,
    "div": null,
    "find": {
     "transport": [
      "Г2458391"
     ],
     "amount": [
      "8 050",
      "8050"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 75.0,
    "transport": "М7620418",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 75.0,
    "div": null,
    "find": {
     "transport": [
      "М7620418"
     ],
     "amount": [
      "75",
      "75"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8050.0,
    "transport": "М7620418",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Фрахт",
    "base": "",
    "src": 8050.0,
    "div": null,
    "find": {
     "transport": [
      "М7620418"
     ],
     "amount": [
      "8 050",
      "8050"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 75.0,
    "transport": "М7620418",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 75.0,
    "div": null,
    "find": {
     "transport": [
      "Л3095746"
     ],
     "amount": [
      "75",
      "75"
     ]
    }
   },
   {
    "date": "22.04.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8050.0,
    "transport": "Л3095746",
    "payer": "Al Hilal Maritime Services",
    "docNo": "234571766/CQ",
    "desc": "Фрахт",
    "base": "",
    "src": 8050.0,
    "div": null,
    "find": {
     "transport": [
      "Л3095746"
     ],
     "amount": [
      "8 050",
      "8050"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 6,
    "col": "transport",
    "correct": "Л3095746",
    "wrong": "М7620418",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc68",
  "fileNames": [
   "68.pdf"
  ],
  "invoiceFile": "68.pdf",
  "invoice": {
   "supplier": "NAS Cargo",
   "inn": "",
   "number": "293270676/LV",
   "date": "12.05.2025",
   "net": 59850.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 59850.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 7,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8550.0,
    "transport": "Я4829173",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "Я4829173"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   },
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8550.0,
    "transport": "Ё3095672",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "Ё3095672"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   },
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8550.0,
    "transport": "Ж6158304",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "Ж6158304"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   },
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8550.0,
    "transport": "З1746295",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "З1746295"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   },
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8550.0,
    "transport": "И9482051",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "И9482051"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   },
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 8550.0,
    "transport": "Й2563709",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "Й2563709"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   },
   {
    "date": "12.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 5850.0,
    "transport": "К8034516",
    "payer": "Al Hilal Maritime Services",
    "docNo": "293270676/LV",
    "desc": "Фрахт",
    "base": "",
    "src": 8550.0,
    "div": null,
    "find": {
     "transport": [
      "К8034516"
     ],
     "amount": [
      "8 550",
      "8550"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 6,
    "col": "amount",
    "correct": 8550.0,
    "wrong": 5850.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc78",
  "fileNames": [
   "78.pdf"
  ],
  "invoiceFile": "78.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/260009",
   "date": "24.04.2026",
   "net": 722456.12,
   "vatRate": 0,
   "vat": 0.0,
   "total": 722456.12,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.04.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "USD",
    "amount": 722456.12,
    "transport": "M1218370",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/260009",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 722456.12,
    "div": null,
    "find": {
     "transport": [
      "M1218370"
     ],
     "amount": [
      "722 456",
      "722456"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc82",
  "fileNames": [
   "82.pdf"
  ],
  "invoiceFile": "82.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/260016",
   "date": "17.07.2026",
   "net": 181071.45,
   "vatRate": 0,
   "vat": 0.0,
   "total": 181071.45,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "17.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "RUB",
    "amount": 811071.45,
    "transport": "R6145702",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/260016",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 181071.45,
    "div": null,
    "find": {
     "transport": [
      "R6145702"
     ],
     "amount": [
      "181 071",
      "181071"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 181071.45,
    "wrong": 811071.45,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc87",
  "fileNames": [
   "87.pdf"
  ],
  "invoiceFile": "87.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "0112/1-25",
   "date": "02.12.2025",
   "net": 127167.34,
   "vatRate": 0,
   "vat": 0.0,
   "total": 127167.34,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 22,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4649.1,
    "transport": "Р0068320",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 4649.1,
    "div": null,
    "find": {
     "transport": [
      "Р0068320"
     ],
     "amount": [
      "4 649",
      "4649"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 13909.0,
    "transport": "Н3916722",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 13909.0,
    "div": null,
    "find": {
     "transport": [
      "Н3916722"
     ],
     "amount": [
      "13 909",
      "13909"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4678.0,
    "transport": "Ж9808427",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 4678.0,
    "div": null,
    "find": {
     "transport": [
      "Ж9808427"
     ],
     "amount": [
      "4 678",
      "4678"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1526.0,
    "transport": "Й1900213",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 1526.0,
    "div": null,
    "find": {
     "transport": [
      "Й1900213"
     ],
     "amount": [
      "1 526",
      "1526"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 11154.0,
    "transport": "Ё2646135",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 11154.0,
    "div": null,
    "find": {
     "transport": [
      "Ё2646135"
     ],
     "amount": [
      "11 154",
      "11154"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 10279.0,
    "transport": "Ц2209986",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 10279.0,
    "div": null,
    "find": {
     "transport": [
      "Ц2209986"
     ],
     "amount": [
      "10 279",
      "10279"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 996.0,
    "transport": "Х4603530",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 996.0,
    "div": null,
    "find": {
     "transport": [
      "Х4603530"
     ],
     "amount": [
      "996",
      "996"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 29700.0,
    "transport": "К5926415",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 29700.0,
    "div": null,
    "find": {
     "transport": [
      "К5926415"
     ],
     "amount": [
      "29 700",
      "29700"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8827.6,
    "transport": "З8030576",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 8827.6,
    "div": null,
    "find": {
     "transport": [
      "З8030576"
     ],
     "amount": [
      "8 828",
      "8828"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1020.88,
    "transport": "Ж5397905",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 1020.88,
    "div": null,
    "find": {
     "transport": [
      "Ж5397905"
     ],
     "amount": [
      "1 021",
      "1021"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2580.0,
    "transport": "Х4489129",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 2580.0,
    "div": null,
    "find": {
     "transport": [
      "Х4489129"
     ],
     "amount": [
      "2 580",
      "2580"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8451.6,
    "transport": "Щ6696269",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 8451.6,
    "div": null,
    "find": {
     "transport": [
      "Щ6696269"
     ],
     "amount": [
      "8 452",
      "8452"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3025.23,
    "transport": "А3523422",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 15471.0,
    "div": 80,
    "find": {
     "transport": [
      "А3523422"
     ],
     "amount": [
      "15 471",
      "15471"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 9524.44,
    "transport": "Л1434985",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 15471.0,
    "div": 253,
    "find": {
     "transport": [
      "Л1434985"
     ],
     "amount": [
      "15 471",
      "15471"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2710.51,
    "transport": "О7410653",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 15471.0,
    "div": 72,
    "find": {
     "transport": [
      "О7410653"
     ],
     "amount": [
      "15 471",
      "15471"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 26.35,
    "transport": "Х5087737",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 15471.0,
    "div": 0,
    "find": {
     "transport": [
      "Х5087737"
     ],
     "amount": [
      "15 471",
      "15471"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 184.47,
    "transport": "Ж2654656",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 15471.0,
    "div": 4,
    "find": {
     "transport": [
      "Ж2654656"
     ],
     "amount": [
      "15 471",
      "15471"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2738.6,
    "transport": "Ш5756814",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 2738.6,
    "div": null,
    "find": {
     "transport": [
      "Ш5756814"
     ],
     "amount": [
      "2 739",
      "2739"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 695.55,
    "transport": "Ё2632993",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 1575.5,
    "div": 21,
    "find": {
     "transport": [
      "Ё2632993"
     ],
     "amount": [
      "1 576",
      "1576"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 879.95,
    "transport": "Щ5938830",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 1575.5,
    "div": 27,
    "find": {
     "transport": [
      "Щ5938830"
     ],
     "amount": [
      "1 576",
      "1576"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8475.9,
    "transport": "А7805625",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 8475.9,
    "div": null,
    "find": {
     "transport": [
      "А7805625"
     ],
     "amount": [
      "8 476",
      "8476"
     ]
    }
   },
   {
    "date": "02.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1135.16,
    "transport": "Ч5553843",
    "payer": "BASL",
    "docNo": "0112/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 1135.16,
    "div": null,
    "find": {
     "transport": [
      "Ч5553843"
     ],
     "amount": [
      "1 135",
      "1135"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 18,
    "col": "base",
    "correct": "по весу",
    "wrong": "по объему",
    "type": "неверная база распределения"
   }
  ]
 },
 {
  "key": "doc89",
  "fileNames": [
   "89.pdf"
  ],
  "invoiceFile": "89.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "1906/1-25",
   "date": "19.06.2025",
   "net": 172710.94,
   "vatRate": 0,
   "vat": 0.0,
   "total": 172710.94,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 21,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1181.5,
    "transport": "Ь7745533",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 1181.5,
    "div": null,
    "find": {
     "transport": [
      "Ь7745533"
     ],
     "amount": [
      "1 182",
      "1182"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 9640.45,
    "transport": "П7847231",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 9640.45,
    "div": null,
    "find": {
     "transport": [
      "П7847231"
     ],
     "amount": [
      "9 640",
      "9640"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2073.0,
    "transport": "М0484622",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 2073.0,
    "div": null,
    "find": {
     "transport": [
      "М0484622"
     ],
     "amount": [
      "2 073",
      "2073"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4727.55,
    "transport": "А0061275",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 4727.55,
    "div": null,
    "find": {
     "transport": [
      "А0061275"
     ],
     "amount": [
      "4 728",
      "4728"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 985.0,
    "transport": "Э3577554",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 985.0,
    "div": null,
    "find": {
     "transport": [
      "Э3577554"
     ],
     "amount": [
      "985",
      "985"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2134.4,
    "transport": "Й8191816",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 2134.4,
    "div": null,
    "find": {
     "transport": [
      "Й8191816"
     ],
     "amount": [
      "2 134",
      "2134"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8667.94,
    "transport": "Э8964542",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 8667.94,
    "div": null,
    "find": {
     "transport": [
      "Э8964542"
     ],
     "amount": [
      "8 668",
      "8668"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8796.2,
    "transport": "Ф6834457",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 8796.2,
    "div": null,
    "find": {
     "transport": [
      "Ф6834457"
     ],
     "amount": [
      "8 796",
      "8796"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1288.6,
    "transport": "С7968982",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 1288.6,
    "div": null,
    "find": {
     "transport": [
      "С7968982"
     ],
     "amount": [
      "1 289",
      "1289"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 9170.0,
    "transport": "Ш3966500",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 9170.0,
    "div": null,
    "find": {
     "transport": [
      "Ш3966500"
     ],
     "amount": [
      "9 170",
      "9170"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 15976.3,
    "transport": "Ч0089236",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 15976.3,
    "div": null,
    "find": {
     "transport": [
      "Ч0089236"
     ],
     "amount": [
      "15 976",
      "15976"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3212.4,
    "transport": "Н5630928",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 3747.8,
    "div": 1,
    "find": {
     "transport": [
      "Н5630928"
     ],
     "amount": [
      "3 748",
      "3748"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 535.4,
    "transport": "Ъ0746517",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 3747.8,
    "div": 0,
    "find": {
     "transport": [
      "Ъ0746517"
     ],
     "amount": [
      "3 748",
      "3748"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 30435.52,
    "transport": "Д6383982",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 30435.52,
    "div": null,
    "find": {
     "transport": [
      "Д6383982"
     ],
     "amount": [
      "30 436",
      "30436"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 31858.6,
    "transport": "Й1892739",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 31858.6,
    "div": null,
    "find": {
     "transport": [
      "Й1892739"
     ],
     "amount": [
      "31 859",
      "31859"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 31323.88,
    "transport": "Р5446704",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 31323.88,
    "div": null,
    "find": {
     "transport": [
      "Р5446704"
     ],
     "amount": [
      "31 324",
      "31324"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 966.0,
    "transport": "А3441460",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 966.0,
    "div": null,
    "find": {
     "transport": [
      "А3441460"
     ],
     "amount": [
      "966",
      "966"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 5635.0,
    "transport": "Д7055064",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 5635.0,
    "div": null,
    "find": {
     "transport": [
      "Д7055064"
     ],
     "amount": [
      "5 635",
      "5635"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2843.0,
    "transport": "И4717781",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 2843.0,
    "div": null,
    "find": {
     "transport": [
      "И4717781"
     ],
     "amount": [
      "2 843",
      "2843"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 925.2,
    "transport": "Ш9242668",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 925.2,
    "div": null,
    "find": {
     "transport": [
      "Ш9242668"
     ],
     "amount": [
      "925",
      "925"
     ]
    }
   },
   {
    "date": "19.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 335.0,
    "transport": "Б2686716",
    "payer": "BASL",
    "docNo": "1906/1-25",
    "desc": "Фрахт",
    "base": "",
    "src": 335.0,
    "div": null,
    "find": {
     "transport": [
      "Б2686716"
     ],
     "amount": [
      "335",
      "335"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 12,
    "col": "base",
    "correct": "по весу",
    "wrong": "по объему",
    "type": "неверная база распределения"
   }
  ]
 },
 {
  "key": "doc107",
  "fileNames": [
   "107.pdf"
  ],
  "invoiceFile": "107.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "ZY3044-320",
   "date": "26.02.2026",
   "net": 1768.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1768.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 2,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "26.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1767.9,
    "transport": "Ь6581012",
    "payer": "Best Goods Trader",
    "docNo": "ZY3044-320",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 1768.0,
    "div": 17,
    "find": {
     "transport": [
      "Ь6581012"
     ],
     "amount": [
      "1 768",
      "1768"
     ]
    }
   },
   {
    "date": "26.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 0.1,
    "transport": "В3670685",
    "payer": "Best Goods Trader",
    "docNo": "ZY3044-320",
    "desc": "Фрахт",
    "base": "по объему",
    "src": 1768.0,
    "div": 0,
    "find": {
     "transport": [
      "В3670685"
     ],
     "amount": [
      "1 768",
      "1768"
     ]
    }
   }
  ],
  "_errors": []
 },
 {
  "key": "doc110",
  "fileNames": [
   "110.pdf"
  ],
  "invoiceFile": "110.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "0106/1-26",
   "date": "29.06.2026",
   "net": 57189.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 57189.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 17,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 5875.0,
    "transport": "I8257641",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 5875.0,
    "div": null,
    "find": {
     "transport": [
      "I8257641"
     ],
     "amount": [
      "5 875",
      "5875"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3998.0,
    "transport": "Y0362311",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 3998.0,
    "div": null,
    "find": {
     "transport": [
      "Y0362311"
     ],
     "amount": [
      "3 998",
      "3998"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2912.0,
    "transport": "B0917977",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2912.0,
    "div": null,
    "find": {
     "transport": [
      "B0917977"
     ],
     "amount": [
      "2 912",
      "2912"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4159.68,
    "transport": "L1947500",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 4952.0,
    "div": 5,
    "find": {
     "transport": [
      "L1947500"
     ],
     "amount": [
      "4 952",
      "4952"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 792.32,
    "transport": "A2796389",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 4952.0,
    "div": 1,
    "find": {
     "transport": [
      "A2796389"
     ],
     "amount": [
      "4 952",
      "4952"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 7739.0,
    "transport": "W2861264",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 7739.0,
    "div": null,
    "find": {
     "transport": [
      "W2861264"
     ],
     "amount": [
      "7 739",
      "7739"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1668.0,
    "transport": "V8772596",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1668.0,
    "div": null,
    "find": {
     "transport": [
      "V8772596"
     ],
     "amount": [
      "1 668",
      "1668"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3540.0,
    "transport": "K2645866",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 3540.0,
    "div": null,
    "find": {
     "transport": [
      "K2645866"
     ],
     "amount": [
      "3 540",
      "3540"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1139.0,
    "transport": "R2708017",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1139.0,
    "div": null,
    "find": {
     "transport": [
      "R2708017"
     ],
     "amount": [
      "1 139",
      "1139"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1020.0,
    "transport": "M6858228",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1020.0,
    "div": null,
    "find": {
     "transport": [
      "M6858228"
     ],
     "amount": [
      "1 020",
      "1020"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 575.0,
    "transport": "B7478286",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 575.0,
    "div": null,
    "find": {
     "transport": [
      "B7478286"
     ],
     "amount": [
      "575",
      "575"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2647.0,
    "transport": "Z2935930",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2647.0,
    "div": null,
    "find": {
     "transport": [
      "Z2935930"
     ],
     "amount": [
      "2 647",
      "2647"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 380.0,
    "transport": "O5966190",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 380.0,
    "div": null,
    "find": {
     "transport": [
      "O5966190"
     ],
     "amount": [
      "380",
      "380"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1567.0,
    "transport": "V1601963",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1567.0,
    "div": null,
    "find": {
     "transport": [
      "V1601963"
     ],
     "amount": [
      "1 567",
      "1567"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4537.0,
    "transport": "S1273344",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 4537.0,
    "div": null,
    "find": {
     "transport": [
      "S1273344"
     ],
     "amount": [
      "4 537",
      "4537"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 535.0,
    "transport": "C0046898",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 535.0,
    "div": null,
    "find": {
     "transport": [
      "C0046898"
     ],
     "amount": [
      "535",
      "535"
     ]
    }
   },
   {
    "date": "29.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 14105.0,
    "transport": "F3298575",
    "payer": "BASL",
    "docNo": "0106/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 14105.0,
    "div": null,
    "find": {
     "transport": [
      "F3298575"
     ],
     "amount": [
      "14 105",
      "14105"
     ]
    }
   }
  ],
  "_errors": []
 },
 {
  "key": "doc112",
  "fileNames": [
   "112.pdf"
  ],
  "invoiceFile": "112.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "1506/1-26",
   "date": "02.07.2026",
   "net": 164000.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 164000.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 28,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 198.34,
    "transport": "A8967727",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 345.0,
    "div": 8,
    "find": {
     "transport": [
      "A8967727"
     ],
     "amount": [
      "345",
      "345"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 146.66,
    "transport": "L2351355",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 345.0,
    "div": 6,
    "find": {
     "transport": [
      "L2351355"
     ],
     "amount": [
      "345",
      "345"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2288.0,
    "transport": "A6749453",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2288.0,
    "div": null,
    "find": {
     "transport": [
      "A6749453"
     ],
     "amount": [
      "2 288",
      "2288"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2083.0,
    "transport": "B0670532",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2083.0,
    "div": null,
    "find": {
     "transport": [
      "B0670532"
     ],
     "amount": [
      "2 083",
      "2083"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 11102.77,
    "transport": "M3346575",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 23237.0,
    "div": 1086,
    "find": {
     "transport": [
      "M3346575"
     ],
     "amount": [
      "23 237",
      "23237"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 12134.23,
    "transport": "S7054754",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 23237.0,
    "div": 1187,
    "find": {
     "transport": [
      "S7054754"
     ],
     "amount": [
      "23 237",
      "23237"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 19524.0,
    "transport": "X9757279",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 19524.0,
    "div": null,
    "find": {
     "transport": [
      "X9757279"
     ],
     "amount": [
      "19 524",
      "19524"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2147.0,
    "transport": "C2457131",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2147.0,
    "div": null,
    "find": {
     "transport": [
      "C2457131"
     ],
     "amount": [
      "2 147",
      "2147"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 6294.0,
    "transport": "V6524583",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 6294.0,
    "div": null,
    "find": {
     "transport": [
      "V6524583"
     ],
     "amount": [
      "6 294",
      "6294"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2752.0,
    "transport": "Q4772554",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2752.0,
    "div": null,
    "find": {
     "transport": [
      "Q4772554"
     ],
     "amount": [
      "2 752",
      "2752"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 17236.0,
    "transport": "W7926350",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 17236.0,
    "div": null,
    "find": {
     "transport": [
      "W7926350"
     ],
     "amount": [
      "17 236",
      "17236"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1065.0,
    "transport": "O1161390",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1065.0,
    "div": null,
    "find": {
     "transport": [
      "O1161390"
     ],
     "amount": [
      "1 065",
      "1065"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4120.0,
    "transport": "X8504019",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 4120.0,
    "div": null,
    "find": {
     "transport": [
      "X8504019"
     ],
     "amount": [
      "4 120",
      "4120"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1315.0,
    "transport": "S9108163",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1315.0,
    "div": null,
    "find": {
     "transport": [
      "S9108163"
     ],
     "amount": [
      "1 315",
      "1315"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 20534.0,
    "transport": "X5843681",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 20534.0,
    "div": null,
    "find": {
     "transport": [
      "X5843681"
     ],
     "amount": [
      "20 534",
      "20534"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1200.51,
    "transport": "X9037203",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 4742.0,
    "div": 6,
    "find": {
     "transport": [
      "X9037203"
     ],
     "amount": [
      "4 742",
      "4742"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3541.49,
    "transport": "O4067643",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 4742.0,
    "div": 17,
    "find": {
     "transport": [
      "O4067643"
     ],
     "amount": [
      "4 742",
      "4742"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 14096.0,
    "transport": "F5254229",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 14096.0,
    "div": null,
    "find": {
     "transport": [
      "F5254229"
     ],
     "amount": [
      "14 096",
      "14096"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 7832.0,
    "transport": "F6953989",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 7832.0,
    "div": null,
    "find": {
     "transport": [
      "F6953989"
     ],
     "amount": [
      "7 832",
      "7832"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 19.53,
    "transport": "U4370114",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 16511.0,
    "div": 0,
    "find": {
     "transport": [
      "U4370114"
     ],
     "amount": [
      "16 511",
      "16511"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 16491.47,
    "transport": "P0630864",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 16511.0,
    "div": 25,
    "find": {
     "transport": [
      "P0630864"
     ],
     "amount": [
      "16 511",
      "16511"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1504.0,
    "transport": "K7755611",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1504.0,
    "div": null,
    "find": {
     "transport": [
      "K7755611"
     ],
     "amount": [
      "1 504",
      "1504"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 955.0,
    "transport": "L0633838",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 955.0,
    "div": null,
    "find": {
     "transport": [
      "L0633838"
     ],
     "amount": [
      "955",
      "955"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 5696.0,
    "transport": "D7758003",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 5696.0,
    "div": null,
    "find": {
     "transport": [
      "D7758003"
     ],
     "amount": [
      "5 696",
      "5696"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1586.0,
    "transport": "A4944840",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 1586.0,
    "div": null,
    "find": {
     "transport": [
      "A4944840"
     ],
     "amount": [
      "1 586",
      "1586"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1464.58,
    "transport": "Z6622260",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 5971.0,
    "div": 0,
    "find": {
     "transport": [
      "Z6622260"
     ],
     "amount": [
      "5 971",
      "5971"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4506.42,
    "transport": "U0242163",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "src": 5971.0,
    "div": 0,
    "find": {
     "transport": [
      "U0242163"
     ],
     "amount": [
      "5 971",
      "5971"
     ]
    }
   },
   {
    "date": "02.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2167.0,
    "transport": "X9282516",
    "payer": "BASL",
    "docNo": "1506/1-26",
    "desc": "Фрахт",
    "base": "",
    "src": 2167.0,
    "div": null,
    "find": {
     "transport": [
      "X9282516"
     ],
     "amount": [
      "2 167",
      "2167"
     ]
    }
   }
  ],
  "_errors": []
 },
 {
  "key": "doc123",
  "fileNames": [
   "123.pdf"
  ],
  "invoiceFile": "123.pdf",
  "invoice": {
   "supplier": "Мультимодальные решения",
   "inn": "",
   "number": "У0867-73",
   "date": "22.06.2026",
   "net": 170000.0,
   "vatRate": 22,
   "vat": 37400.0,
   "total": 170000.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "22.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Мультимодальные решения",
    "currency": "USD",
    "amount": 170000.0,
    "transport": "W8774455",
    "payer": "Торг и Импорт",
    "docNo": "У0867-73",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 170000.0,
    "div": null,
    "find": {
     "transport": [
      "W8774455"
     ],
     "amount": [
      "170 000",
      "170000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc138",
  "fileNames": [
   "138.pdf"
  ],
  "invoiceFile": "138.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "376",
   "date": "07.09.2026",
   "net": 181106.55,
   "vatRate": 22,
   "vat": 39843.45,
   "total": 220950.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "07.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 24623.95,
    "transport": "X1214130",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "376",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 52000.0,
    "div": null,
    "find": {
     "transport": [
      "X1214130"
     ],
     "amount": [
      "52 000",
      "52000"
     ]
    }
   },
   {
    "date": "07.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 4713.11,
    "transport": "X1214130",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "376",
    "desc": "Простои",
    "base": "",
    "src": 5750.0,
    "div": null,
    "find": {
     "transport": [
      "X1214130"
     ],
     "amount": [
      "5 750",
      "5750"
     ]
    }
   },
   {
    "date": "07.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 127868.85,
    "transport": "X1214130",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "376",
    "desc": "Вывоз",
    "base": "",
    "src": 156000.0,
    "div": null,
    "find": {
     "transport": [
      "X1214130"
     ],
     "amount": [
      "156 000",
      "156000"
     ]
    }
   },
   {
    "date": "07.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 5901.64,
    "transport": "X1214130",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "376",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 7200.0,
    "div": null,
    "find": {
     "transport": [
      "X1214130"
     ],
     "amount": [
      "7 200",
      "7200"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 42622.95,
    "wrong": 24623.95,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc144",
  "fileNames": [
   "144.pdf"
  ],
  "invoiceFile": "144.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "56229",
   "date": "18.08.2026",
   "net": 8450.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 8450.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "18.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "EUR",
    "amount": 8450.0,
    "transport": "K3477664",
    "payer": "BASL",
    "docNo": "56229",
    "desc": "Фрахт",
    "base": "",
    "src": 8450.0,
    "div": null,
    "find": {
     "transport": [
      "K3477664"
     ],
     "amount": [
      "8 450",
      "8450"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc149",
  "fileNames": [
   "149.pdf"
  ],
  "invoiceFile": "149.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "56327",
   "date": "04.09.2026",
   "net": 8500.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 8500.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "04.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 5800.0,
    "transport": "I5091744",
    "payer": "BASL",
    "docNo": "56327",
    "desc": "Фрахт",
    "base": "",
    "src": 8500.0,
    "div": null,
    "find": {
     "transport": [
      "I5091744"
     ],
     "amount": [
      "8 500",
      "8500"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 8500.0,
    "wrong": 5800.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc153",
  "fileNames": [
   "153.pdf"
  ],
  "invoiceFile": "153.pdf",
  "invoice": {
   "supplier": "Быстрая доставка",
   "inn": "",
   "number": "250436",
   "date": "05.06.2025",
   "net": 1986.5,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1986.5,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "05.06.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Быстрая доставка",
    "currency": "EUR",
    "amount": 1986.5,
    "transport": "Е5488133",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "250436",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 1986.5,
    "div": null,
    "find": {
     "transport": [
      "Е5488133"
     ],
     "amount": [
      "1 986",
      "1986"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc170",
  "fileNames": [
   "170.pdf"
  ],
  "invoiceFile": "170.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/250004",
   "date": "21.10.2025",
   "net": 882814.57,
   "vatRate": 0,
   "vat": 0.0,
   "total": 882814.57,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "21.10.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "RUB",
    "amount": 828815.57,
    "transport": "T5077876",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/250004",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 882814.57,
    "div": null,
    "find": {
     "transport": [
      "T5077876"
     ],
     "amount": [
      "882 815",
      "882815"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 882814.57,
    "wrong": 828815.57,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc174",
  "fileNames": [
   "174.pdf"
  ],
  "invoiceFile": "174.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/250009",
   "date": "09.12.2025",
   "net": 447672.05,
   "vatRate": 0,
   "vat": 0.0,
   "total": 447672.05,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "09.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "USD",
    "amount": 447672.05,
    "transport": "Y3158445",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/250009",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 447672.05,
    "div": null,
    "find": {
     "transport": [
      "Y3158445"
     ],
     "amount": [
      "447 672",
      "447672"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc197",
  "fileNames": [
   "197.pdf"
  ],
  "invoiceFile": "197.pdf",
  "invoice": {
   "supplier": "Fast Freight",
   "inn": "",
   "number": "PT5823-806546",
   "date": "14.05.2026",
   "net": 16050.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 16050.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.05.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Fast Freight",
    "currency": "USD",
    "amount": 61050.0,
    "transport": "D2245170",
    "payer": "Best Goods Trader",
    "docNo": "PT5823-806546",
    "desc": "Фрахт",
    "base": "",
    "src": 16050.0,
    "div": null,
    "find": {
     "transport": [
      "D2245170"
     ],
     "amount": [
      "16 050",
      "16050"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 16050.0,
    "wrong": 61050.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc201",
  "fileNames": [
   "201.pdf"
  ],
  "invoiceFile": "201.pdf",
  "invoice": {
   "supplier": "Great Shipper",
   "inn": "",
   "number": "AT001_0218",
   "date": "31.01.2026",
   "net": 7699.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 7699.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "31.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "USD",
    "amount": 6300.0,
    "transport": "F8350096",
    "payer": "Trade Link",
    "docNo": "AT001_0218",
    "desc": "Фрахт",
    "base": "",
    "src": 6300.0,
    "div": null,
    "find": {
     "transport": [
      "F8350096"
     ],
     "amount": [
      "6 300",
      "6300"
     ]
    }
   },
   {
    "date": "31.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "USD",
    "amount": 1195.0,
    "transport": "F8350096",
    "payer": "Trade Link",
    "docNo": "AT001_0218",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 1195.0,
    "div": null,
    "find": {
     "transport": [
      "F8350096"
     ],
     "amount": [
      "1 195",
      "1195"
     ]
    }
   },
   {
    "date": "31.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "EUR",
    "amount": 204.0,
    "transport": "F8350096",
    "payer": "Trade Link",
    "docNo": "AT001_0218",
    "desc": "Терминальная обработка",
    "base": "",
    "src": 204.0,
    "div": null,
    "find": {
     "transport": [
      "F8350096"
     ],
     "amount": [
      "204",
      "204"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 2,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc207",
  "fileNames": [
   "207.pdf"
  ],
  "invoiceFile": "207.pdf",
  "invoice": {
   "supplier": "Great Shipper",
   "inn": "",
   "number": "AT003_0318",
   "date": "26.02.2026",
   "net": 1732.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1732.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "26.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "USD",
    "amount": 4100.0,
    "transport": "G8929889",
    "payer": "Trade Link",
    "docNo": "AT003_0318",
    "desc": "Фрахт",
    "base": "",
    "src": 1400.0,
    "div": null,
    "find": {
     "transport": [
      "G8929889"
     ],
     "amount": [
      "1 400",
      "1400"
     ]
    }
   },
   {
    "date": "26.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "USD",
    "amount": 332.0,
    "transport": "G8929889",
    "payer": "Trade Link",
    "docNo": "AT003_0318",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 332.0,
    "div": null,
    "find": {
     "transport": [
      "G8929889"
     ],
     "amount": [
      "332",
      "332"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 1400.0,
    "wrong": 4100.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc213",
  "fileNames": [
   "213.pdf"
  ],
  "invoiceFile": "213.pdf",
  "invoice": {
   "supplier": "Transly",
   "inn": "",
   "number": "1282",
   "date": "06.08.2026",
   "net": 1445.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1445.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "06.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "EUR",
    "amount": 1445.0,
    "transport": "W1969440",
    "payer": "Strategic Import",
    "docNo": "1282",
    "desc": "Фрахт",
    "base": "",
    "src": 1445.0,
    "div": null,
    "find": {
     "transport": [
      "W1969440"
     ],
     "amount": [
      "1 445",
      "1445"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc214",
  "fileNames": [
   "214.pdf"
  ],
  "invoiceFile": "214.pdf",
  "invoice": {
   "supplier": "Transly",
   "inn": "",
   "number": "1297",
   "date": "14.08.2026",
   "net": 170.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 170.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "USD",
    "amount": 210.0,
    "transport": "P3602216",
    "payer": "Strategic Import",
    "docNo": "1297",
    "desc": "Фрахт",
    "base": "",
    "src": 120.0,
    "div": null,
    "find": {
     "transport": [
      "P3602216"
     ],
     "amount": [
      "120",
      "120"
     ]
    }
   },
   {
    "date": "14.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "USD",
    "amount": 50.0,
    "transport": "P3602216",
    "payer": "Strategic Import",
    "docNo": "1297",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 50.0,
    "div": null,
    "find": {
     "transport": [
      "P3602216"
     ],
     "amount": [
      "50",
      "50"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 120.0,
    "wrong": 210.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc219",
  "fileNames": [
   "219.pdf"
  ],
  "invoiceFile": "219.pdf",
  "invoice": {
   "supplier": "Transly",
   "inn": "",
   "number": "1762",
   "date": "16.08.2026",
   "net": 2025.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2025.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "16.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "EUR",
    "amount": 2025.0,
    "transport": "L5156302",
    "payer": "Strategic Import",
    "docNo": "1762",
    "desc": "Фрахт",
    "base": "",
    "src": 2025.0,
    "div": null,
    "find": {
     "transport": [
      "L5156302"
     ],
     "amount": [
      "2 025",
      "2025"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc246",
  "fileNames": [
   "246.pdf"
  ],
  "invoiceFile": "246.pdf",
  "invoice": {
   "supplier": "Карго-Транс",
   "inn": "",
   "number": "JJZ29177502",
   "date": "10.08.2026",
   "net": 29100.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 29100.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "10.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Карго-Транс",
    "currency": "RUB",
    "amount": 92100.0,
    "transport": "X5692139",
    "payer": "Мастер Импорта",
    "docNo": "JJZ29177502",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 29100.0,
    "div": null,
    "find": {
     "transport": [
      "X5692139"
     ],
     "amount": [
      "29 100",
      "29100"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 29100.0,
    "wrong": 92100.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc251",
  "fileNames": [
   "251.pdf"
  ],
  "invoiceFile": "251.pdf",
  "invoice": {
   "supplier": "Карго-Транс",
   "inn": "",
   "number": "LRX45917301",
   "date": "28.09.2026",
   "net": 97740.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 97740.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "28.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Карго-Транс",
    "currency": "USD",
    "amount": 97740.0,
    "transport": "L9180300",
    "payer": "Мастер Импорта",
    "docNo": "LRX45917301",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 97740.0,
    "div": null,
    "find": {
     "transport": [
      "L9180300"
     ],
     "amount": [
      "97 740",
      "97740"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc258",
  "fileNames": [
   "258.pdf"
  ],
  "invoiceFile": "258.pdf",
  "invoice": {
   "supplier": "Marine Bridge",
   "inn": "",
   "number": "834",
   "date": "24.02.2026",
   "net": 2190.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2190.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 1290.0,
    "transport": "K7085320",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "834",
    "desc": "Фрахт",
    "base": "",
    "src": 2190.0,
    "div": null,
    "find": {
     "transport": [
      "K7085320"
     ],
     "amount": [
      "2 190",
      "2190"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 2190.0,
    "wrong": 1290.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc260",
  "fileNames": [
   "260.pdf"
  ],
  "invoiceFile": "260.pdf",
  "invoice": {
   "supplier": "Marine Bridge",
   "inn": "",
   "number": "836",
   "date": "24.02.2026",
   "net": 22650.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 22650.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 3,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 7550.0,
    "transport": "T7440784",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "836",
    "desc": "Фрахт",
    "base": "",
    "src": 7550.0,
    "div": null,
    "find": {
     "transport": [
      "Z4779710"
     ],
     "amount": [
      "7 550",
      "7550"
     ]
    }
   },
   {
    "date": "24.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 7550.0,
    "transport": "K1931194",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "836",
    "desc": "Фрахт",
    "base": "",
    "src": 7550.0,
    "div": null,
    "find": {
     "transport": [
      "K1931194"
     ],
     "amount": [
      "7 550",
      "7550"
     ]
    }
   },
   {
    "date": "24.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 7550.0,
    "transport": "T7440784",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "836",
    "desc": "Фрахт",
    "base": "",
    "src": 7550.0,
    "div": null,
    "find": {
     "transport": [
      "T7440784"
     ],
     "amount": [
      "7 550",
      "7550"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "transport",
    "correct": "Z4779710",
    "wrong": "T7440784",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc265",
  "fileNames": [
   "265.pdf"
  ],
  "invoiceFile": "265.pdf",
  "invoice": {
   "supplier": "Терра Логистика",
   "inn": "",
   "number": "0039527.2",
   "date": "24.11.2025",
   "net": 40900.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 40900.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "USD",
    "amount": 40900.0,
    "transport": "F0782433",
    "payer": "Мередиан Импорт",
    "docNo": "0039527.2",
    "desc": "Терминальная обработка",
    "base": "",
    "src": 40900.0,
    "div": null,
    "find": {
     "transport": [
      "F0782433"
     ],
     "amount": [
      "40 900",
      "40900"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc270",
  "fileNames": [
   "270.pdf"
  ],
  "invoiceFile": "270.pdf",
  "invoice": {
   "supplier": "Терра Логистика",
   "inn": "",
   "number": "0040069.3",
   "date": "05.12.2025",
   "net": 48000.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 48000.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "05.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "RUB",
    "amount": 84000.0,
    "transport": "D6516068",
    "payer": "Мередиан Импорт",
    "docNo": "0040069.3",
    "desc": "Вывоз",
    "base": "",
    "src": 48000.0,
    "div": null,
    "find": {
     "transport": [
      "D6516068"
     ],
     "amount": [
      "48 000",
      "48000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 48000.0,
    "wrong": 84000.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc272",
  "fileNames": [
   "272.pdf"
  ],
  "invoiceFile": "272.pdf",
  "invoice": {
   "supplier": "Терра Логистика",
   "inn": "",
   "number": "0040508.3",
   "date": "12.01.2026",
   "net": 108000.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 108000.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "12.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "USD",
    "amount": 48000.0,
    "transport": "B8149053",
    "payer": "Мередиан Импорт",
    "docNo": "0040508.3",
    "desc": "Вывоз",
    "base": "",
    "src": 48000.0,
    "div": null,
    "find": {
     "transport": [
      "B8149053"
     ],
     "amount": [
      "48 000",
      "48000"
     ]
    }
   },
   {
    "date": "12.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "RUB",
    "amount": 60000.0,
    "transport": "B8149053",
    "payer": "Мередиан Импорт",
    "docNo": "0040508.3",
    "desc": "Простои",
    "base": "",
    "src": 60000.0,
    "div": null,
    "find": {
     "transport": [
      "B8149053"
     ],
     "amount": [
      "60 000",
      "60000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc277",
  "fileNames": [
   "277.pdf"
  ],
  "invoiceFile": "277.pdf",
  "invoice": {
   "supplier": "Al-Rihla Logistics",
   "inn": "",
   "number": "INV-013905",
   "date": "26.10.2022",
   "net": 2335.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2335.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "26.10.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 1785.0,
    "transport": "J0560549",
    "payer": "VELOCITY",
    "docNo": "INV-013905",
    "desc": "Фрахт",
    "base": "",
    "src": 1785.0,
    "div": null,
    "find": {
     "transport": [
      "J0560549"
     ],
     "amount": [
      "1 785",
      "1785"
     ]
    }
   },
   {
    "date": "26.10.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 510.0,
    "transport": "J0560549",
    "payer": "VELOCITY",
    "docNo": "INV-013905",
    "desc": "Терминальная обработка",
    "base": "",
    "src": 150.0,
    "div": null,
    "find": {
     "transport": [
      "J0560549"
     ],
     "amount": [
      "150",
      "150"
     ]
    }
   },
   {
    "date": "26.10.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 400.0,
    "transport": "J0560549",
    "payer": "VELOCITY",
    "docNo": "INV-013905",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 400.0,
    "div": null,
    "find": {
     "transport": [
      "J0560549"
     ],
     "amount": [
      "400",
      "400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 1,
    "col": "amount",
    "correct": 150.0,
    "wrong": 510.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc282",
  "fileNames": [
   "282.pdf"
  ],
  "invoiceFile": "282.pdf",
  "invoice": {
   "supplier": "Al-Rihla Logistics",
   "inn": "",
   "number": "INV-014078",
   "date": "01.11.2022",
   "net": 3475.45,
   "vatRate": 0,
   "vat": 0.0,
   "total": 3475.45,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "01.11.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "EUR",
    "amount": 3004.75,
    "transport": "D8072402",
    "payer": "VELOCITY",
    "docNo": "INV-014078",
    "desc": "Фрахт",
    "base": "",
    "src": 3004.75,
    "div": null,
    "find": {
     "transport": [
      "D8072402"
     ],
     "amount": [
      "3 005",
      "3005"
     ]
    }
   },
   {
    "date": "01.11.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 70.7,
    "transport": "D8072402",
    "payer": "VELOCITY",
    "docNo": "INV-014078",
    "desc": "Терминальная обработка",
    "base": "",
    "src": 70.7,
    "div": null,
    "find": {
     "transport": [
      "D8072402"
     ],
     "amount": [
      "71",
      "71"
     ]
    }
   },
   {
    "date": "01.11.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 400.0,
    "transport": "D8072402",
    "payer": "VELOCITY",
    "docNo": "INV-014078",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 400.0,
    "div": null,
    "find": {
     "transport": [
      "D8072402"
     ],
     "amount": [
      "400",
      "400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc286",
  "fileNames": [
   "286.pdf"
  ],
  "invoiceFile": "286.pdf",
  "invoice": {
   "supplier": "Shenzhen Hangchen International Logistics",
   "inn": "",
   "number": "51",
   "date": "26.09.2022",
   "net": 2730.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2730.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "26.09.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Shenzhen Hangchen International Logistics",
    "currency": "USD",
    "amount": 7230.0,
    "transport": "A5204285",
    "payer": "Optimum",
    "docNo": "51",
    "desc": "Экспедиторские услуги",
    "base": "",
    "src": 2730.0,
    "div": null,
    "find": {
     "transport": [
      "A5204285"
     ],
     "amount": [
      "2 730",
      "2730"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 2730.0,
    "wrong": 7230.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc291",
  "fileNames": [
   "291.pdf"
  ],
  "invoiceFile": "291.pdf",
  "invoice": {
   "supplier": "Shenzhen Hangchen International Logistics",
   "inn": "",
   "number": "58",
   "date": "30.09.2022",
   "net": 448.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 448.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "30.09.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Shenzhen Hangchen International Logistics",
    "currency": "EUR",
    "amount": 448.0,
    "transport": "E1467153",
    "payer": "Optimum",
    "docNo": "58",
    "desc": "Дополнительные услуги",
    "base": "",
    "src": 448.0,
    "div": null,
    "find": {
     "transport": [
      "E1467153"
     ],
     "amount": [
      "448",
      "448"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc296",
  "fileNames": [
   "296.pdf"
  ],
  "invoiceFile": "296.pdf",
  "invoice": {
   "supplier": "Новый Путь",
   "inn": "",
   "number": "06-1223",
   "date": "23.12.2019",
   "net": 1440.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1440.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "23.12.2019",
    "dt": "41",
    "kt": "60",
    "supplier": "Новый Путь",
    "currency": "USD",
    "amount": 4140.0,
    "transport": "D6052182",
    "payer": "Возим все",
    "docNo": "06-1223",
    "desc": "Фрахт",
    "base": "",
    "src": 1440.0,
    "div": null,
    "find": {
     "transport": [
      "D6052182"
     ],
     "amount": [
      "1 440",
      "1440"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 1440.0,
    "wrong": 4140.0,
    "type": "цифры местами"
   }
  ]
 }
];
