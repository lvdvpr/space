package com.with.space.trade.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.with.space.trade.dto.ItemListResponse;
import com.with.space.trade.service.TradeService;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/api/trades")
public class TradeController {

  private final TradeService tradeService;

  public TradeController(TradeService tradeService) {
    this.tradeService = tradeService;
  }

  @GetMapping("/itemList")
  public List<ItemListResponse> getItemList() {
    return tradeService.getItemList();
  }

  @GetMapping("/itemDetail/{itemId}")
  public String getMethodName(@RequestParam String param) {
      return new String();
  }
  
}
