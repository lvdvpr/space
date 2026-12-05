package com.with.space.trade.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.with.space.trade.dto.ItemDetailResponse;
import com.with.space.trade.dto.ItemListResponse;
import com.with.space.trade.mapper.TradeMapper;

@Service
public class TradeService {
  
  private final TradeMapper tradeMapper;

  public TradeService(TradeMapper tradeMapper) {
    this.tradeMapper = tradeMapper;
  }

  public List<ItemListResponse> getItemList() {
    return tradeMapper.getItemList();
  }

  public ItemDetailResponse getItemDetail(Long itemId) {
    ItemDetailResponse itemDetail = tradeMapper.getItemDetail(itemId);
    if (itemDetail != null) {
      itemDetail.setImageUrls(tradeMapper.getItemImages(itemId));
    }
    return itemDetail;
  }
}
