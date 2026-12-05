package com.with.space.trade.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.with.space.trade.dto.ItemDetailResponse;
import com.with.space.trade.dto.ItemListResponse;

@Mapper
public interface TradeMapper {
  List<ItemListResponse> getItemList();
  ItemDetailResponse getItemDetail(Long itemId);
  List<String> getItemImages(Long itemId);
  
}
